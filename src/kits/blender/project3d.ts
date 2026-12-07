import * as THREE from "three";
import { Vec3 } from "./BlenderScene3D";

export type ScreenPoint = {
  x: number;
  y: number;
  visible: boolean;
};

/**
 * Pure deterministic 3D world -> 2D Remotion canvas pixel projection.
 * Uses the exact same PerspectiveCamera parameters as <BlenderScene3D /> so
 * <PartTag /> callouts stay 100% locked to 3D parts across camera pans and zooms.
 */
export function projectWorldToScreen(
  worldPos: Vec3,
  cameraPosition: Vec3,
  cameraLookAt: Vec3,
  width: number,
  height: number,
  fov?: number
): ScreenPoint {
  const isLandscape = width > height;
  const resolvedFov = fov ?? (isLandscape ? 22 : 28);

  const cam = new THREE.PerspectiveCamera(resolvedFov, width / height, 0.05, 150);
  cam.position.set(cameraPosition[0], cameraPosition[1], cameraPosition[2]);
  cam.lookAt(cameraLookAt[0], cameraLookAt[1], cameraLookAt[2]);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();

  const v = new THREE.Vector3(worldPos[0], worldPos[1], worldPos[2]);
  v.project(cam);

  return {
    x: ((v.x + 1) * 0.5) * width,
    y: ((1 - v.y) * 0.5) * height,
    visible: v.z >= -1 && v.z <= 1,
  };
}
