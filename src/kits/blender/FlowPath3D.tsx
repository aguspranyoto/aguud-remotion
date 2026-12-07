import React, { useEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Vec3 } from "./BlenderScene3D";

export type FlowPath3DProps = {
  /** Ordered 3D world waypoints along which energy/current/water flows */
  points: Vec3[];
  /** Tube radius in world units (default 0.014) */
  radius?: number;
  /** Semantic flow color (default "#E5484D" electric red) */
  color?: string;
  /** Number of dashes repeating along the path length (default 8) */
  dashRepeat?: number;
  /** Cycles per second of marching dashes (default 1.6) */
  speed?: number;
  /** Overall opacity (default 0.95) */
  opacity?: number;
  /** Show or hide the flow path */
  visible?: boolean;
};

/**
 * Deterministic animated marching-dashes 3D energy/current/fluid flow tube
 * for explainer-3d cutaways (e.g. electric current flowing through MCB -> Relay -> Shunt).
 * Driven 100% by Remotion's useCurrentFrame() with zero non-deterministic timers.
 */
export const FlowPath3D: React.FC<FlowPath3DProps> = ({
  points,
  radius = 0.014,
  color = "#E5484D",
  dashRepeat = 8,
  speed = 1.6,
  opacity = 0.95,
  visible = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const geometry = useMemo(() => {
    const vectors = points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const curve = new THREE.CatmullRomCurve3(vectors, false, "catmullrom", 0.2);
    return new THREE.TubeGeometry(curve, Math.max(24, points.length * 14), radius, 10, false);
  }, [points, radius]);

  const texture = useMemo(() => {
    const W = 256;
    const H = 16;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, W, H);
      // Glowing capsule dash occupying 58% of each cycle
      const grad = ctx.createLinearGradient(0, 0, W * 0.62, 0);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.18, color);
      grad.addColorStop(0.82, color);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W * 0.62, H);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(dashRepeat, 1);
    tex.needsUpdate = true;
    return tex;
  }, [color, dashRepeat]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  // Deterministic UV scroll along tube length
  texture.offset.x = -((frame / fps) * speed) % 1;

  if (!visible || opacity <= 0.01 || points.length < 2) return null;

  return (
    <mesh geometry={geometry} renderOrder={10}>
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
};
