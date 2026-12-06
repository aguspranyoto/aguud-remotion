import React, { useEffect, useMemo, useState } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import { GLTF, GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type Vec3 = [number, number, number];

// Module-level cache so each .glb is fetched & parsed once across all rendered frames
const gltfCache = new Map<string, Promise<GLTF>>();
const loader = new GLTFLoader();

function loadGltfCached(url: string): Promise<GLTF> {
  let promise = gltfCache.get(url);
  if (!promise) {
    promise = new Promise<GLTF>((resolve, reject) => {
      loader.load(url, resolve, undefined, reject);
    });
    gltfCache.set(url, promise);
  }
  return promise;
}

export type BlenderScene3DProps = {
  children: React.ReactNode;
  /** Animated camera position (compute via useCurrentFrame / interpolate) */
  cameraPosition?: Vec3;
  /** Animated camera lookAt target (compute via useCurrentFrame / interpolate) */
  cameraLookAt?: Vec3;
  /** Vertical FOV (default: 50 for 9:16 portrait, 34 for 16:9 landscape) */
  fov?: number;
  style?: React.CSSProperties;
};

/**
 * Syncs PerspectiveCamera position & lookAt deterministically on every Remotion frame.
 */
const CameraRig: React.FC<{ position: Vec3; lookAt: Vec3 }> = ({
  position,
  lookAt,
}) => {
  const { camera } = useThree();
  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  camera.updateMatrixWorld();
  return null;
};

/**
 * Frame-accurate Three.js stage for rendering Blender `.glb` assets inside Remotion.
 * Uses the matte editorial light rig from `references/explainer-3d/reference.md` §5
 * (soft ambient + hemisphere + diffuse key light, zero harsh specular glare).
 */
export const BlenderScene3D: React.FC<BlenderScene3DProps> = ({
  children,
  cameraPosition = [0, 1.2, 4.8],
  cameraLookAt = [0, 0, 0],
  fov,
  style,
}) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const resolvedFov = fov ?? (isLandscape ? 34 : 50);

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: cameraPosition, fov: resolvedFov, near: 0.05, far: 100 }}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.NoToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{
        position: "absolute",
        inset: 0,
        ...style,
      }}
    >
      <CameraRig position={cameraPosition} lookAt={cameraLookAt} />
      {/* Matte editorial light rig (zero specular lamp hotspots) */}
      <ambientLight color="#FFFBF5" intensity={1.15} />
      <hemisphereLight args={["#FAF6F0", "#CFC2B2", 0.72]} />
      <directionalLight
        color="#FFF8EE"
        position={[4.5, 7.5, 5.5]}
        intensity={0.78}
      />
      {children}
    </ThreeCanvas>
  );
};

export type PartTransform = {
  /** Offset added to the part's original Blender position */
  positionOffset?: Vec3;
  /** Offset added to the part's original Blender rotation (radians) */
  rotationOffset?: Vec3;
  /** Multiplier applied to the part's original scale */
  scale?: number | Vec3;
  /** Opacity override (0..1) for smooth cutaway fade-outs */
  opacity?: number;
  /** Show or hide the part */
  visible?: boolean;
};

export type BlenderModelProps = {
  /** Path relative to public/, e.g. "videos/ac-explainer-3d/models/ac-unit.glb" */
  src: string;
  position?: Vec3;
  rotation?: Vec3;
  scale?: number | Vec3;
  /** Center the model's bounding box at [0, 0, 0] automatically (default true) */
  autoCenter?: boolean;
  /** Enforce matte editorial roughness=1, metalness=0 + subtle #2A2A26 edge creases */
  matteEditorial?: boolean;
  /** Frame-accurate per-part overrides keyed by Blender object/mesh name */
  parts?: Record<string, PartTransform>;
  /** Optional embedded glTF animation clip name to scrub deterministically */
  clipName?: string;
  /** Time in seconds to evaluate `clipName` at (derive from frame / fps) */
  clipTimeSec?: number;
};

/**
 * Loads a `.glb` exported from Blender with Remotion `delayRender()` synchronization:
 * - Guaranteed loaded before Remotion captures any frame (no blank Suspense frames)
 * - Isolated cloned scene & materials (safe across multiple Remotion scenes)
 * - Optional matte editorial look + subtle ink crease lines
 * - Deterministic per-part transforms (`parts`) for cutaways, spinning fans, sliding covers
 * - Deterministic glTF AnimationMixer scrubbing (`clipName` + `clipTimeSec`)
 */
export const BlenderModel: React.FC<BlenderModelProps> = ({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  autoCenter = true,
  matteEditorial = true,
  parts,
  clipName,
  clipTimeSec = 0,
}) => {
  const url = staticFile(src);
  const { gl, scene, camera, invalidate } = useThree();
  const [gltf, setGltf] = useState<GLTF | null>(null);
  const [handle] = useState(() => delayRender(`Loading Blender model: ${src}`));

  useEffect(() => {
    let active = true;
    loadGltfCached(url)
      .then((loaded) => {
        if (!active) return;
        setGltf(loaded);
      })
      .catch((err) => {
        if (!active) return;
        cancelRender(err);
      });
    return () => {
      active = false;
    };
  }, [url]);

  const prepared = useMemo(() => {
    if (!gltf) return null;

    const cloned = gltf.scene.clone(true);
    const bases = new Map<
      string,
      { pos: THREE.Vector3; rot: THREE.Euler; scl: THREE.Vector3 }
    >();

    cloned.traverse((obj) => {
      bases.set(obj.name, {
        pos: obj.position.clone(),
        rot: obj.rotation.clone(),
        scl: obj.scale.clone(),
      });

      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }

        if (matteEditorial && mesh.material) {
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          for (const mat of mats) {
            if ("roughness" in mat) {
              (mat as THREE.MeshStandardMaterial).roughness = 1;
            }
            if ("metalness" in mat) {
              (mat as THREE.MeshStandardMaterial).metalness = 0;
            }
            if ("envMapIntensity" in mat) {
              (mat as THREE.MeshStandardMaterial).envMapIntensity = 0;
            }
          }

          // Subtle editorial ink crease lines matching references/explainer-3d/reference.md §5
          const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, 32);
          const edgesMat = new THREE.LineBasicMaterial({
            color: "#2A2A26",
            transparent: true,
            opacity: 0.26,
          });
          const lines = new THREE.LineSegments(edgesGeo, edgesMat);
          lines.name = "__aguud_edges__";
          mesh.add(lines);
        }
      }
    });

    if (autoCenter) {
      const box = new THREE.Box3().setFromObject(cloned);
      const center = box.getCenter(new THREE.Vector3());
      cloned.position.sub(center);
    }

    let animMixer: THREE.AnimationMixer | null = null;
    let action: THREE.AnimationAction | null = null;
    if (gltf.animations && gltf.animations.length > 0) {
      animMixer = new THREE.AnimationMixer(cloned);
      const targetClip = clipName
        ? gltf.animations.find((c) => c.name === clipName)
        : gltf.animations[0];
      if (targetClip) {
        action = animMixer.clipAction(targetClip);
        action.play();
      }
    }

    return {
      root: cloned,
      baseTransforms: bases,
      mixer: animMixer,
      clipAction: action,
    };
  }, [gltf, autoCenter, matteEditorial, clipName]);

  useEffect(() => {
    if (!prepared) return;
    // Force R3F + WebGL to paint the newly mounted GLTF meshes before releasing delayRender
    invalidate();
    const raf = requestAnimationFrame(() => {
      gl.render(scene, camera);
      continueRender(handle);
    });
    return () => {
      cancelAnimationFrame(raf);
      prepared.mixer?.stopAllAction();
    };
  }, [prepared, handle, gl, scene, camera, invalidate]);

  if (!prepared) {
    return null;
  }

  const { root, baseTransforms, mixer, clipAction } = prepared;

  // Scrub embedded Blender animation deterministically (never uses THREE.Clock)
  if (mixer && clipAction && clipName !== undefined) {
    mixer.setTime(clipTimeSec);
  }

  // Apply deterministic per-part overrides on every frame
  if (parts) {
    for (const [partName, cfg] of Object.entries(parts)) {
      const target = root.getObjectByName(partName);
      const base = baseTransforms.get(partName);
      if (!target || !base) continue;

      target.visible = cfg.visible ?? true;

      const po = cfg.positionOffset ?? [0, 0, 0];
      target.position.set(
        base.pos.x + po[0],
        base.pos.y + po[1],
        base.pos.z + po[2]
      );

      const ro = cfg.rotationOffset ?? [0, 0, 0];
      target.rotation.set(
        base.rot.x + ro[0],
        base.rot.y + ro[1],
        base.rot.z + ro[2]
      );

      if (cfg.scale !== undefined) {
        const s: Vec3 =
          typeof cfg.scale === "number"
            ? [cfg.scale, cfg.scale, cfg.scale]
            : cfg.scale;
        target.scale.set(
          base.scl.x * s[0],
          base.scl.y * s[1],
          base.scl.z * s[2]
        );
      } else {
        target.scale.copy(base.scl);
      }

      if (cfg.opacity !== undefined) {
        target.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const mat of mats) {
              if (!mat) continue;
              mat.transparent = cfg.opacity! < 0.999;
              mat.opacity = cfg.opacity!;
              mat.depthWrite = cfg.opacity! > 0.5;
            }
          }
        });
      }
    }
  }

  return (
    <primitive
      object={root}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};
