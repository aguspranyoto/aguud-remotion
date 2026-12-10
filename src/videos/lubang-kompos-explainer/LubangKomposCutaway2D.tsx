import React from "react";

export type LubangKomposCutaway2DProps = {
  cutawayProgress?: number; // 0..1, how much of front soil is removed
  activePart?: "waste-green" | "waste-brown" | "soil-cover" | "drain" | "lid";
};

const C = {
  soil: "#C4BEB4",
  soilDark: "#A8A29A",
  green: "#30A46C",
  brown: "#E59862",
  drain: "#3E63DD",
  ink: "#16171B",
  casing: "#D6D8D6",
};

export const LubangKomposCutaway2D: React.FC<LubangKomposCutaway2DProps> = ({
  cutawayProgress = 0.85,
}) => {
  const frontOpacity = 1 - cutawayProgress;
  return (
    <svg width={720} height={900} viewBox="0 0 720 900" style={{ overflow: "visible" }}>
      {/* Ground surface */}
      <rect x={0} y={200} width={720} height={120} fill={C.soil} stroke={C.ink} strokeWidth={2} />
      {/* Pit cavity (back wall) */}
      <rect x={160} y={200} width={400} height={520} fill={C.soilDark} stroke={C.ink} strokeWidth={2} />
      {/* Waste layers */}
      <rect x={170} y={560} width={380} height={80} fill={C.brown} stroke={C.ink} strokeWidth={1.5} />
      <rect x={170} y={480} width={380} height={80} fill={C.green} stroke={C.ink} strokeWidth={1.5} />
      <rect x={170} y={400} width={380} height={80} fill={C.brown} stroke={C.ink} strokeWidth={1.5} />
      <rect x={170} y={320} width={380} height={80} fill={C.green} stroke={C.ink} strokeWidth={1.5} />
      {/* Soil cover */}
      <rect x={150} y={190} width={420} height={30} fill={C.soil} stroke={C.ink} strokeWidth={2} />
      {/* Drain pipe */}
      <rect x={560} y={640} width={120} height={24} fill={C.drain} stroke={C.ink} strokeWidth={2} rx={12} />
      {/* Lid (front, removable) */}
      <rect
        x={150}
        y={160}
        width={420}
        height={40}
        fill={C.casing}
        stroke={C.ink}
        strokeWidth={2}
        opacity={frontOpacity}
      />
      {/* Labels */}
      <text x={360} y={260} fontSize={20} fill={C.ink} textAnchor="middle" fontWeight={700}>
        Lubang Kompos
      </text>
    </svg>
  );
};

export default LubangKomposCutaway2D;