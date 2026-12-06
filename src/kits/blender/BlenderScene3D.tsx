import React, { Suspense, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useGLTF } from "@react-three/drei";
import { staticFile, useVideoConfig } from "remotion";

export type BlenderScene3DProps = {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  style?: React.CSSProperties;
};

/**
 * Frame-accurate Three.js stage for rendering Blender .glb assets or procedural 3D
 * inside Remotion compositions with transparent background so PaperStage shows through.
 */
export const BlenderScene3D: React.FC<BlenderScene3DProps> = ({
  children,
  cameraPosition = [0, 1.4, 4.8],
  fov = 38,
  style,
}) => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: cameraPosition, fov }}
      gl={{ alpha: true, antialias: true }}
      style={{
        position: "absolute",
        inset: 0,
        ...style,
      }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.35} />
      <directionalLight position={[-5, 2, -4]} intensity={0.45} color="#8AD6F2" />
      <Suspense fallback={null}>{children}</Suspense>
    </ThreeCanvas>
  );
};

export type BlenderModelProps = {
  /** Path relative to public/, e.g. "videos/ac-explainer-3d/models/ac-unit.glb" */
  src: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
};

/**
 * Loads a .glb exported from Blender with cloned scene graph so multiple instances stay independent.
 */
export const BlenderModel: React.FC<BlenderModelProps> = ({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const gltf = useGLTF(staticFile(src));
  const cloned = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  return (
    <primitive
      object={cloned}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};
