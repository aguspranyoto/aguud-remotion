import React, { useEffect, useMemo } from "react";
import * as THREE from "three";

export type MeterFaceplate3DProps = {
  /** Text displayed on the LCD, e.g. "0.45", "0.00", "5174", "32.60" */
  lcdText: string;
  /** Whether power is ON (green KREDIT LED) or OFF/low (red LED) */
  ledState?: "green" | "red" | "off";
  /** Optional keypad button currently pressed (e.g. "5", "1", "7", "4", "enter") */
  activeKey?: string | null;
  /** Offset along +Z when Shell_Front peels away */
  peelZ?: number;
  /** Opacity (0..1) */
  opacity?: number;
  /** Whether LCD backlight is glowing during darkroom blackout */
  lcdGlow?: boolean;
};

/**
 * High-resolution procedural 3D faceplate mounted flush on Shell_Front's +Z face
 * (width=1.02, height=1.28, center=[0, 0.44, 0.223] in Three.js with autoCenter=false).
 */
export const MeterFaceplate3D: React.FC<MeterFaceplate3DProps> = ({
  lcdText,
  ledState = "green",
  activeKey = null,
  peelZ = 0,
  opacity = 1,
  lcdGlow = false,
}) => {
  const texture = useMemo(() => {
    const W = 1024;
    const H = 1280;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Clean MCB light-grey faceplate background matching Shell_Front
    ctx.fillStyle = "#EAECEB";
    ctx.fillRect(0, 0, W, H);

    // Subtle inner border bevel
    ctx.strokeStyle = "#C6CAC8";
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    // Top emerald accent bar
    ctx.fillStyle = "#38A369";
    ctx.fillRect(24, 24, W - 48, 16);

    // Red warning text
    ctx.fillStyle = "#C93B3B";
    ctx.font = "800 26px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("AWAS! MERUSAK SEGEL & METER DIDENDA", W / 2, 108);

    // LCD recessed outer frame
    const lcdX = 165;
    const lcdY = 175;
    const lcdW = 460;
    const lcdH = 195;
    ctx.fillStyle = "#C2C7C4";
    ctx.beginPath();
    ctx.roundRect(lcdX - 16, lcdY - 16, lcdW + 32, lcdH + 32, 18);
    ctx.fill();
    ctx.strokeStyle = "#8C9390";
    ctx.lineWidth = 4;
    ctx.stroke();

    // LCD olive-green screen
    ctx.fillStyle = lcdGlow ? "#D8E5C5" : "#C9D2BE";
    ctx.beginPath();
    ctx.roundRect(lcdX, lcdY, lcdW, lcdH, 10);
    ctx.fill();

    // Ghost 888888 segments
    ctx.fillStyle = "rgba(35, 42, 32, 0.08)";
    ctx.font = "700 108px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText("88888", lcdX + lcdW - 28, lcdY + 132);

    // Active LCD digits
    ctx.fillStyle = "#1E241C";
    ctx.font = "800 108px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(lcdText, lcdX + lcdW - 28, lcdY + 132);

    // kWh unit inside LCD
    ctx.fillStyle = "#2E362B";
    ctx.font = "700 24px 'JetBrains Mono', monospace";
    ctx.fillText("kWh", lcdX + lcdW - 28, lcdY + 172);

    // Optical port ring on upper right
    const optX = 810;
    const optY = 278;
    ctx.fillStyle = "#D4D8D6";
    ctx.beginPath();
    ctx.arc(optX, optY, 82, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8D9390";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = "#252930";
    ctx.beginPath();
    ctx.arc(optX, optY, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#414852";
    ctx.beginPath();
    ctx.arc(optX - 10, optY - 10, 13, 0, Math.PI * 2);
    ctx.fill();

    // 3 Status LEDs below LCD
    const leds = [
      { x: 280, label: "KREDIT", active: ledState !== "off", color: ledState === "red" ? "#E5484D" : "#30A46C" },
      { x: 375, label: "TAMPER", active: false, color: "#9AA0A6" },
      { x: 470, label: "imp/kWh", active: ledState === "red", color: "#E5484D" },
    ];
    for (const led of leds) {
      ctx.fillStyle = led.active ? led.color : "#AEB4B8";
      ctx.beginPath();
      ctx.arc(led.x, 448, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#7D8488";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#4B5156";
      ctx.font = "700 17px Inter, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(led.label, led.x, 488);
    }

    // Left specification panel
    ctx.strokeStyle = "#C3C8C6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(72, 540, 405, 195, 14);
    ctx.stroke();

    ctx.fillStyle = "#22252A";
    ctx.font = "800 30px Inter, Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("kWh METER PRABAYAR", 96, 594);

    ctx.fillStyle = "#525860";
    ctx.font = "600 22px Inter, Arial, sans-serif";
    ctx.fillText("Fase tunggal 2 kawat · STS", 96, 636);
    ctx.fillText("230 V 5(60) A 50 Hz", 96, 672);
    ctx.fillText("Kelas 1 1600 imp/kWh", 96, 708);

    // Barcode block
    const bcX = 76;
    const bcY = 780;
    const bars = [4, 2, 6, 3, 2, 5, 2, 4, 7, 2, 3, 5, 2, 6, 3, 2, 4, 2, 6, 3, 5, 2, 4, 2, 3, 6, 2, 4, 5, 2, 3, 4, 2, 6, 3, 2, 5, 4];
    let bx = bcX;
    ctx.fillStyle = "#1E2125";
    bars.forEach((bw, idx) => {
      if (idx % 2 === 0) {
        ctx.fillRect(bx, bcY, bw * 2.6, 108);
      }
      bx += bw * 2.6 + 2.5;
    });

    ctx.fillStyle = "#22252A";
    ctx.font = "700 30px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("1234 5678 901", 275, 934);
    ctx.fillStyle = "#6F757C";
    ctx.font = "700 18px Inter, Arial, sans-serif";
    ctx.fillText("NOMOR METER", 275, 968);

    // Right 3x4 Keypad recessed tray
    const kpX = 528;
    const kpY = 550;
    const kpW = 420;
    const kpH = 510;
    ctx.fillStyle = "#DFE2E1";
    ctx.beginPath();
    ctx.roundRect(kpX, kpY, kpW, kpH, 24);
    ctx.fill();
    ctx.strokeStyle = "#AEB4B2";
    ctx.lineWidth = 4;
    ctx.stroke();

    const keys = [
      ["1", "2", "3"],
      ["4", "5", "6"],
      ["7", "8", "9"],
      ["←", "0", "↵"],
    ];

    const btnW = 108;
    const btnH = 96;
    const gapX = 24;
    const gapY = 24;
    const startX = kpX + 24;
    const startY = kpY + 26;

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const label = keys[r][c];
        const x = startX + c * (btnW + gapX);
        const y = startY + r * (btnH + gapY);
        const isEnter = label === "↵";
        const isPressed =
          activeKey === label || (isEnter && activeKey === "enter");

        ctx.fillStyle = isPressed
          ? "#F4D44C"
          : isEnter
            ? "#E5484D"
            : "#F8F9F8";
        ctx.beginPath();
        ctx.roundRect(x, y, btnW, btnH, 16);
        ctx.fill();
        ctx.strokeStyle = isEnter ? "#B93236" : "#A6ACA9";
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = isEnter && !isPressed ? "#FFFFFF" : "#1C1E22";
        ctx.font = "800 44px Inter, Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x + btnW / 2, y + btnH / 2 + 2);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }, [lcdText, ledState, activeKey, lcdGlow]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture || opacity <= 0.01) return null;

  return (
    <mesh position={[0, 0.44, 0.224 + peelZ]}>
      <planeGeometry args={[1.00, 1.26]} />
      <meshBasicMaterial
        map={texture}
        transparent={opacity < 0.999}
        opacity={opacity}
        depthWrite={opacity >= 0.999}
        toneMapped={false}
      />
    </mesh>
  );
};

/**
 * Live 3D LCD digit display mounted flush on the internal PCB LCD module
 * (Internal_LCD_Glass is at [-0.08, 0.84, -0.037] in Three.js with autoCenter=false).
 */
export const InternalLcd3D: React.FC<{ lcdText: string }> = ({ lcdText }) => {
  const texture = useMemo(() => {
    const W = 512;
    const H = 200;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#C5CEBA";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(32, 38, 28, 0.09)";
    ctx.font = "700 116px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText("88888", W - 26, 134);

    ctx.fillStyle = "#191E17";
    ctx.font = "800 116px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(lcdText, W - 26, 134);

    ctx.fillStyle = "#2E362B";
    ctx.font = "700 24px 'JetBrains Mono', monospace";
    ctx.fillText("kWh", W - 26, 176);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [lcdText]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture) return null;

  return (
    <mesh position={[-0.08, 0.84, -0.035]}>
      <planeGeometry args={[0.37, 0.14]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
};
