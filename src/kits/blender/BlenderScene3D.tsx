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
  /**
   * Low-FOV isometric-like lens (default: 28 for 9:16 portrait, 22 for 16:9 landscape)
   * matching kitabedah.id's clean parallel-feeling 3/4 cutaway framing.
   */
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
 * Frame-accurate Three.js stage for rendering Image-to-3D / Blender / forma-3d `.glb`
 * cutaways in 100% kitabedah.id studio style:
 * - Pure neutral studio white lighting (zero warm-cream tint, zero harsh specular glare)
 * - Low-FOV isometric 3/4 framing
 * - Transparent canvas over #FBFCFA KitabedahStage
 */
export const BlenderScene3D: React.FC<BlenderScene3DProps> = ({
  children,
  cameraPosition = [4.6, 3.8, 5.2],
  cameraLookAt = [0, 0, 0],
  fov,
  style,
}) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const resolvedFov = fov ?? (isLandscape ? 22 : 28);

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: cameraPosition, fov: resolvedFov, near: 0.05, far: 150 }}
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
      {/* High-key bright kitabedah studio light rig (calibrated to token.webp) */}
      <ambientLight color="#FFFFFF" intensity={1.75} />
      <hemisphereLight args={["#FFFFFF", "#E6EBF2", 1.05]} />
      <directionalLight
        color="#FFFFFF"
        position={[4.5, 7.5, 7.0]}
        intensity={1.35}
      />
      <directionalLight
        color="#F6F9FF"
        position={[-4.5, 3.5, 5.0]}
        intensity={0.55}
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
  /** Opacity override (0..1) for smooth in-place cutaway fade-outs */
  opacity?: number;
  /** Show or hide the part */
  visible?: boolean;
  /**
   * Optional semantic kitabedah highlight tint (e.g. "#FFD93B" active part,
   * "#E5484D" heat/electric, "#F2461C" overheat, "#3E63DD" magnet/water).
   */
  highlightColor?: string;
};

export type BlenderModelProps = {
  /** Path relative to public/, e.g. "videos/meteran-air-explainer-3d/models/meter.glb" */
  src: string;
  position?: Vec3;
  rotation?: Vec3;
  scale?: number | Vec3;
  /** Center the model's bounding box at [0, 0, 0] automatically (default true) */
  autoCenter?: boolean;
  /**
   * Apply kitabedah technical cutaway shading: clean matte/semi-matte materials +
   * crisp #16171B ink crease outlines (default true).
   */
  kitabedahLook?: boolean;
  /** Frame-accurate per-part overrides keyed by Blender object/mesh name */
  parts?: Record<string, PartTransform>;
  /** Optional embedded glTF animation clip name to scrub deterministically */
  clipName?: string;
  /** Time in seconds to evaluate `clipName` at (derive from frame / fps) */
  clipTimeSec?: number;
};

/**
 * Loads a `.glb` exported from Blender / Image-to-3D / forma-3d with Remotion
 * `delayRender()` synchronization:
 * - Guaranteed loaded before Remotion captures any frame
 * - Isolated cloned scene & materials (safe across multiple scenes)
 * - Clean kitabedah technical shading + crisp #16171B ink crease lines
 * - Deterministic per-part transforms & semantic color highlights synced to VO & TelemetryBar
 */
export const BlenderModel: React.FC<BlenderModelProps> = ({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  autoCenter = true,
  kitabedahLook = true,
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
    const baseColors = new Map<THREE.Material, THREE.Color>();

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

        const mats = mesh.material
          ? Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material]
          : [];

        for (const mat of mats) {
          if ("color" in mat && (mat as THREE.MeshStandardMaterial).color) {
            baseColors.set(
              mat,
              (mat as THREE.MeshStandardMaterial).color.clone()
            );
          }
          if (kitabedahLook) {
            if ("roughness" in mat) {
              (mat as THREE.MeshStandardMaterial).roughness = 0.88;
            }
            if ("metalness" in mat) {
              (mat as THREE.MeshStandardMaterial).metalness = 0.05;
            }
            if ("envMapIntensity" in mat) {
              (mat as THREE.MeshStandardMaterial).envMapIntensity = 0;
            }
          }
        }

        if (kitabedahLook) {
          // Crisp kitabedah technical ink crease lines
          const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, 28);
          const edgesMat = new THREE.LineBasicMaterial({
            color: "#16171B",
            transparent: true,
            opacity: 0.36,
          });
          const lines = new THREE.LineSegments(edgesGeo, edgesMat);
          lines.name = "__kitabedah_edges__";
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
      baseColors,
      mixer: animMixer,
      clipAction: action,
    };
  }, [gltf, autoCenter, kitabedahLook, clipName]);

  useEffect(() => {
    if (!prepared) return;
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

  const { root, baseTransforms, baseColors, mixer, clipAction } = prepared;

  if (mixer && clipAction && clipName !== undefined) {
    mixer.setTime(clipTimeSec);
  }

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

      if (cfg.opacity !== undefined || cfg.highlightColor !== undefined) {
        target.traverse((child) => {
          if (child.name === "__kitabedah_edges__" && cfg.opacity !== undefined) {
            const lineMat = (child as THREE.LineSegments).material as THREE.LineBasicMaterial;
            if (lineMat) {
              lineMat.transparent = true;
              lineMat.opacity = 0.36 * cfg.opacity;
            }
            return;
          }
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const mat of mats) {
              if (!mat) continue;
              if (cfg.opacity !== undefined) {
                const wantTransparent = cfg.opacity < 0.999;
                if (mat.transparent !== wantTransparent) {
                  mat.transparent = wantTransparent;
                  mat.needsUpdate = true;
                }
                mat.opacity = cfg.opacity;
                mat.depthWrite = !wantTransparent;
              }
              if (
                "color" in mat &&
                (mat as THREE.MeshStandardMaterial).color
              ) {
                const stdMat = mat as THREE.MeshStandardMaterial;
                if (cfg.highlightColor) {
                  stdMat.color.set(cfg.highlightColor);
                } else {
                  const orig = baseColors.get(mat);
                  if (orig) stdMat.color.copy(orig);
                }
              }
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
