import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisperData from "../../../public/videos/lift-kabel-putus-explainer/audio/vo/raw_whisper.json";
import { INTER_TIGHT } from "../../core/fonts";
import { SfxCue } from "../../core/SfxTrack";
import { ThumbnailFrame } from "../../core/ThumbnailFrame";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  BarComparisonCard,
  CalloutLabel,
  ChecklistCard,
  ExplainerHeader,
  EXPLAINER_PALETTE,
  GaugeCard,
  InfoCard,
  PaperStage,
  SpeechBubble,
} from "../../kits/explainer";

const VO_SRC = "videos/lift-kabel-putus-explainer/audio/audio_concat.wav";
const SFX_BASE = "videos/lift-kabel-putus-explainer/audio/sfx";

const WHISPER_LINES = rawWhisperData as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);

export const LIFT_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

const INK = EXPLAINER_PALETTE.outline;

/* -------------------------------------------------------------------------- */
/*                     REUSABLE 2.5D VECTOR DIAGRAMS                          */
/* -------------------------------------------------------------------------- */

type ShaftDiagramProps = {
  carY?: number; // 0 (top) .. 1 (bottom)
  wallOpen?: number; // 0 (closed) .. 1 (open cutaway)
  cableCount?: number;
  cablesSnapped?: boolean;
  highlightSingleCable?: boolean;
  brakeClamped?: boolean;
  showGovernorRope?: boolean;
  clampsActive?: boolean;
  speedLines?: boolean;
  sheaveAngle?: number;
  cameraScale?: number;
  cameraShiftY?: number;
};

/** Full 2.5D cutaway elevator shaft on warm paper (front + top + right faces). */
const ShaftDiagram25D: React.FC<ShaftDiagramProps> = ({
  carY = 0.48,
  wallOpen = 1,
  cableCount = 6,
  cablesSnapped = false,
  highlightSingleCable = false,
  brakeClamped = false,
  showGovernorRope = true,
  clampsActive = false,
  speedLines = false,
  sheaveAngle = 0,
  cameraScale = 1,
  cameraShiftY = 0,
}) => {
  const frame = useCurrentFrame();
  const carTop = interpolate(carY, [0, 1], [360, 760]);
  const cwTop = interpolate(carY, [0, 1], [720, 380]);
  const dashOffset = -(frame * 3.5);

  return (
    <svg
      width="960"
      height="1120"
      viewBox="0 0 960 1120"
      style={{
        position: "absolute",
        top: 470,
        left: 60,
        overflow: "visible",
        transform: `translateY(${cameraShiftY}px) scale(${cameraScale})`,
        transformOrigin: "50% 45%",
      }}
    >
      <defs>
        <pattern
          id="concreteHatch"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="14" stroke="#B9935F" strokeWidth="3" />
        </pattern>
      </defs>

      {/* Soft floor contact shadow */}
      <ellipse cx="485" cy="1072" rx="310" ry="26" fill="rgba(20,20,20,0.10)" />

      {/* 2.5D Shaft Right Side Wall (oblique depth) */}
      <polygon
        points="740,80 820,40 820,1010 740,1050"
        fill="#B4BDBD"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* 2.5D Shaft Top Roof Face */}
      <polygon
        points="200,80 280,40 820,40 740,80"
        fill="#E4E2DC"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Shaft Interior Back Wall */}
      <rect
        x="200"
        y="80"
        width="540"
        height="970"
        fill="#CCD1D0"
        stroke={INK}
        strokeWidth="3.5"
      />

      {/* Cutaway cross-section concrete walls (left, right, machine deck, pit floor) */}
      <rect x="200" y="80" width="26" height="970" fill="#CBAA7F" stroke={INK} strokeWidth="3" />
      <rect x="200" y="80" width="26" height="970" fill="url(#concreteHatch)" opacity="0.55" />
      <rect x="714" y="80" width="26" height="970" fill="#CBAA7F" stroke={INK} strokeWidth="3" />
      <rect x="714" y="80" width="26" height="970" fill="url(#concreteHatch)" opacity="0.55" />
      <rect x="226" y="248" width="488" height="22" fill="#CBAA7F" stroke={INK} strokeWidth="3" />
      <rect x="226" y="1024" width="488" height="26" fill="#CBAA7F" stroke={INK} strokeWidth="3" />

      {/* Steel T-Guide Rails */}
      <rect x="256" y="270" width="16" height="754" fill="#91999A" stroke={INK} strokeWidth="3" />
      <rect x="612" y="270" width="16" height="754" fill="#91999A" stroke={INK} strokeWidth="3" />

      {/* Machine Room: Traction Motor + Grooved Sheave + EM Brake */}
      <g>
        <rect x="355" y="228" width="320" height="20" fill="#4B5253" stroke={INK} strokeWidth="3" />
        {/* Motor Cylinder */}
        <rect x="520" y="138" width="135" height="88" rx="12" fill={EXPLAINER_PALETTE.coolBlue} stroke={INK} strokeWidth="3.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={542 + i * 22}
            y1="142"
            x2={542 + i * 22}
            y2="222"
            stroke="#1C628F"
            strokeWidth="4"
          />
        ))}
        {/* Grooved Traction Sheave */}
        <g transform={`translate(455, 180) rotate(${sheaveAngle})`}>
          <circle cx="0" cy="0" r="54" fill="#91999A" stroke={INK} strokeWidth="3.5" />
          <circle cx="0" cy="0" r="36" fill="#E4E2DC" stroke={INK} strokeWidth="3" />
          <line x1="-36" y1="0" x2="36" y2="0" stroke={INK} strokeWidth="3" />
          <line x1="0" y1="-36" x2="0" y2="36" stroke={INK} strokeWidth="3" />
          <circle cx="0" cy="0" r="12" fill="#4B5253" stroke={INK} strokeWidth="3" />
        </g>
        {/* EM Brake Shoes */}
        <rect
          x={brakeClamped ? 496 : 504}
          y="150"
          width="16"
          height="60"
          rx="4"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3"
        />
        {/* Overspeed Governor Wheel (top-left of machine room) */}
        <g transform={`translate(302, 184) rotate(${sheaveAngle * 1.4})`}>
          <circle cx="0" cy="0" r="34" fill={EXPLAINER_PALETTE.highlightYellow} stroke={INK} strokeWidth="3.5" />
          <circle cx="0" cy="0" r="14" fill="#FDFBF7" stroke={INK} strokeWidth="2.5" />
          <line x1="-30" y1="0" x2="30" y2="0" stroke={INK} strokeWidth="2.5" />
        </g>
      </g>

      {/* Separate Blue Governor Rope Loop */}
      {showGovernorRope ? (
        <g>
          <line x1="286" y1="184" x2="286" y2="988" stroke={EXPLAINER_PALETTE.coolBlue} strokeWidth="4.5" />
          <line x1="318" y1="184" x2="318" y2="988" stroke={EXPLAINER_PALETTE.coolBlue} strokeWidth="4.5" strokeDasharray="10 8" strokeDashoffset={dashOffset} />
          <circle cx="302" cy="988" r="22" fill={EXPLAINER_PALETTE.coolBlue} stroke={INK} strokeWidth="3" />
        </g>
      ) : null}

      {/* Counterweight (Right side) */}
      <g transform={`translate(642, ${cwTop})`}>
        <rect x="0" y="0" width="56" height="190" rx="6" fill="#4B5253" stroke={INK} strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x="6"
            y={12 + i * 28}
            width="44"
            height="20"
            fill="#91999A"
            stroke={INK}
            strokeWidth="2"
          />
        ))}
        {/* Counterweight cables up to sheave */}
        {!cablesSnapped ? (
          <line x1="28" y1="0" x2="28" y2={-(cwTop - 220)} stroke="#4B5253" strokeWidth="5" />
        ) : null}
      </g>

      {/* Hoist Cables (1 or 6 braided steel cables) */}
      {Array.from({ length: cableCount }).map((_, idx) => {
        const spread = cableCount === 1 ? 0 : (idx - (cableCount - 1) / 2) * 14;
        const cx = 445 + spread;
        const isHero = !highlightSingleCable || idx === 2;
        const stroke = highlightSingleCable
          ? isHero
            ? EXPLAINER_PALETTE.highlightYellow
            : "rgba(75,82,83,0.22)"
          : "#4B5253";
        const width = highlightSingleCable && isHero ? 7 : 4;

        if (cablesSnapped) {
          const snapY = 305 + (idx % 3) * 18;
          return (
            <g key={idx}>
              <line x1={cx} y1="226" x2={cx + (idx % 2 === 0 ? -12 : 14)} y2={snapY} stroke="#4B5253" strokeWidth="4" />
              <line x1={cx} y1={carTop - 16} x2={cx + (idx % 2 === 0 ? 10 : -12)} y2={carTop - 75} stroke="#4B5253" strokeWidth="4" />
            </g>
          );
        }

        return (
          <line
            key={idx}
            x1={cx}
            y1="226"
            x2={cx}
            y2={carTop - 18}
            stroke={stroke}
            strokeWidth={width}
          />
        );
      })}

      {/* Hydraulic Pit Buffers */}
      {[375, 515].map((bx, i) => (
        <g key={i} transform={`translate(${bx}, 930)`}>
          <rect x="-26" y="78" width="52" height="16" fill="#91999A" stroke={INK} strokeWidth="3" />
          <rect x="-18" y="24" width="36" height="54" fill={EXPLAINER_PALETTE.copper} stroke={INK} strokeWidth="3" />
          <rect x="-10" y="0" width="20" height="26" fill="#E7AE7C" stroke={INK} strokeWidth="3" />
          <rect x="-20" y="-10" width="40" height="12" rx="4" fill={EXPLAINER_PALETTE.accentRed} stroke={INK} strokeWidth="3" />
        </g>
      ))}

      {/* 2.5D Elevator Car */}
      <g transform={`translate(292, ${carTop})`}>
        {/* Steel Sling Crosshead + Safety Plank */}
        <rect x="-24" y="-18" width="354" height="22" rx="4" fill="#91999A" stroke={INK} strokeWidth="3" />
        <rect x="-24" y="232" width="354" height="22" rx="4" fill="#91999A" stroke={INK} strokeWidth="3" />
        {/* 2.5D Car Right Depth */}
        <polygon points="306,4 334,-12 334,218 306,232" fill="#D4D2CC" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        {/* Car Front Shell */}
        <rect x="0" y="4" width="306" height="228" rx="8" fill={EXPLAINER_PALETTE.cardWhite} stroke={INK} strokeWidth="3.5" />
        {/* Brushed Steel Sliding Doors */}
        <rect x="26" y="26" width="124" height="190" fill="#A6BFD1" stroke={INK} strokeWidth="3" />
        <rect x="156" y="26" width="124" height="190" fill="#8FB0C6" stroke={INK} strokeWidth="3" />
        {/* Under-car Red Safety Gear Clamps */}
        <rect
          x="-36"
          y="220"
          width="38"
          height="42"
          rx="6"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3"
        />
        <rect
          x="304"
          y="220"
          width="38"
          height="42"
          rx="6"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3"
        />
        {clampsActive ? (
          <>
            <circle cx="-17" cy="241" r="28" fill="none" stroke={EXPLAINER_PALETTE.accentRed} strokeWidth="4" strokeDasharray="8 6" />
            <circle cx="323" cy="241" r="28" fill="none" stroke={EXPLAINER_PALETTE.accentRed} strokeWidth="4" strokeDasharray="8 6" />
          </>
        ) : null}
      </g>

      {/* Optional falling speed lines */}
      {speedLines ? (
        <g stroke={EXPLAINER_PALETTE.accentRed} strokeWidth="5" strokeLinecap="round" strokeDasharray="24 18" strokeDashoffset={-frame * 12}>
          <line x1="250" y1="300" x2="250" y2="520" />
          <line x1="650" y1="320" x2="650" y2="540" />
          <line x1="445" y1="290" x2="445" y2="470" />
        </g>
      ) : null}

      {/* Peel-away Front Facade Wall (for Scene 01–03 in-place cutaway) */}
      {wallOpen < 0.99 ? (
        <g
          opacity={1 - wallOpen}
          transform={`translate(${-wallOpen * 120}, ${wallOpen * 40})`}
        >
          <rect
            x="200"
            y="80"
            width="540"
            height="970"
            fill="#EDE6DC"
            stroke={INK}
            strokeWidth="3.5"
          />
          {/* Landing doorframe */}
          <rect x="330" y="420" width="240" height="320" fill="#B4BDBD" stroke={INK} strokeWidth="3.5" />
          <rect x="348" y="438" width="100" height="298" fill="#91999A" stroke={INK} strokeWidth="3" />
          <rect x="452" y="438" width="100" height="298" fill="#848D8E" stroke={INK} strokeWidth="3" />
          {/* Floor indicator */}
          <rect x="395" y="365" width="110" height="38" rx="8" fill="#1E1E1E" stroke={INK} strokeWidth="3" />
          <text x="450" y="393" textAnchor="middle" fill={EXPLAINER_PALETTE.accentRed} fontFamily={INTER_TIGHT} fontWeight="800" fontSize="24">
            ▼ 12
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/** Close-up 2.5D Fail-Safe Electromagnetic Brake Diagram */
const EmBrakeDiagram25D: React.FC<{ powerOn: boolean; clamped: boolean }> = ({
  powerOn,
  clamped,
}) => {
  const frame = useCurrentFrame();
  const drumAngle = clamped ? 0 : frame * 5;
  const shoeOffset = clamped ? 0 : 28;

  return (
    <svg
      width="920"
      height="760"
      viewBox="0 0 920 760"
      style={{ position: "absolute", top: 640, left: 80 }}
    >
      {/* Motor Bedplate 2.5D */}
      <polygon points="100,600 160,560 840,560 780,600" fill="#91999A" stroke={INK} strokeWidth="3.5" />
      <rect x="100" y="600" width="680" height="44" fill="#4B5253" stroke={INK} strokeWidth="3.5" />

      {/* Center Rotating Brake Drum */}
      <g transform={`translate(450, 360) rotate(${drumAngle})`}>
        <circle cx="0" cy="0" r="145" fill="#91999A" stroke={INK} strokeWidth="4" />
        <circle cx="0" cy="0" r="102" fill="#CCD1D0" stroke={INK} strokeWidth="3.5" />
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1="-102"
            y1="0"
            x2="102"
            y2="0"
            stroke={INK}
            strokeWidth="3.5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="34" fill="#4B5253" stroke={INK} strokeWidth="3.5" />
      </g>

      {/* Left & Right Fail-Safe Brake Caliper Arms + Red Shoes */}
      <g transform={`translate(${-shoeOffset}, 0)`}>
        <path
          d="M 272 220 C 236 270, 236 450, 272 500 L 306 476 C 278 430, 278 290, 306 244 Z"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3.5"
        />
        {/* Heavy Compression Spring Pushing Inward */}
        <path
          d="M 150 360 L 175 332 L 195 388 L 215 332 L 235 388 L 254 360"
          fill="none"
          stroke={EXPLAINER_PALETTE.copper}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g transform={`translate(${shoeOffset}, 0)`}>
        <path
          d="M 628 220 C 664 270, 664 450, 628 500 L 594 476 C 622 430, 622 290, 594 244 Z"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3.5"
        />
        <path
          d="M 750 360 L 725 332 L 705 388 L 685 332 L 665 388 L 646 360"
          fill="none"
          stroke={EXPLAINER_PALETTE.copper}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Top Electromagnetic Solenoid Coil */}
      <rect
        x="355"
        y="92"
        width="190"
        height="76"
        rx="14"
        fill={powerOn ? EXPLAINER_PALETTE.coolBlue : "#91999A"}
        stroke={INK}
        strokeWidth="3.5"
      />
      <text
        x="450"
        y="138"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily={INTER_TIGHT}
        fontWeight="800"
        fontSize="24"
      >
        {powerOn ? "⚡ LISTRIK ON" : "✕ LISTRIK MATI"}
      </text>

      {/* Locking indicator */}
      {clamped ? (
        <text
          x="450"
          y="696"
          textAnchor="middle"
          fill={EXPLAINER_PALETTE.accentRed}
          fontFamily={INTER_TIGHT}
          fontWeight="900"
          fontSize="34"
        >
          PEGAS LANGSUNG MENJEPIT RODA!
        </text>
      ) : null}
    </svg>
  );
};

/** Close-up 2.5D Centrifugal Overspeed Governor */
const GovernorDiagram25D: React.FC<{
  spinSpeed: number;
  flyout: number; // 0..1
  locked: boolean;
}> = ({ spinSpeed, flyout, locked }) => {
  const frame = useCurrentFrame();
  const angle = locked ? 38 : frame * spinSpeed;
  const weightShift = interpolate(flyout, [0, 1], [0, 44]);

  return (
    <svg
      width="920"
      height="780"
      viewBox="0 0 920 780"
      style={{ position: "absolute", top: 620, left: 80 }}
    >
      {/* Backplate 2.5D */}
      <polygon points="180,90 220,62 760,62 720,90" fill="#E4E2DC" stroke={INK} strokeWidth="3.5" />
      <polygon points="720,90 760,62 760,622 720,650" fill="#B4BDBD" stroke={INK} strokeWidth="3.5" />
      <rect x="180" y="90" width="540" height="560" rx="18" fill="#CCD1D0" stroke={INK} strokeWidth="3.5" />

      {/* Outer Blue Ratchet Ring */}
      <circle cx="450" cy="370" r="228" fill={EXPLAINER_PALETTE.coolBlue} stroke={INK} strokeWidth="4" />
      <circle cx="450" cy="370" r="186" fill="#E4E2DC" stroke={INK} strokeWidth="3.5" />

      {/* Spinning Governor Sheave + Centrifugal Flyweights */}
      <g transform={`translate(450, 370) rotate(${angle})`}>
        <circle cx="0" cy="0" r="150" fill={EXPLAINER_PALETTE.cardWhite} stroke={INK} strokeWidth="4" />
        <line x1="-148" y1="0" x2="148" y2="0" stroke={INK} strokeWidth="4" />
        <line x1="0" y1="-148" x2="0" y2="148" stroke={INK} strokeWidth="4" />
        <circle cx="0" cy="0" r="36" fill="#91999A" stroke={INK} strokeWidth="3.5" />

        {/* Flyweight A (top-right) */}
        <g transform={`translate(${weightShift}, ${-weightShift * 0.4}) rotate(${flyout * 22})`}>
          <rect x="28" y="-76" width="110" height="38" rx="16" fill={EXPLAINER_PALETTE.accentRed} stroke={INK} strokeWidth="3.5" />
          <circle cx="122" cy="-57" r="14" fill={EXPLAINER_PALETTE.highlightYellow} stroke={INK} strokeWidth="3" />
        </g>

        {/* Flyweight B (bottom-left) */}
        <g transform={`translate(${-weightShift}, ${weightShift * 0.4}) rotate(${flyout * 22})`}>
          <rect x="-138" y="38" width="110" height="38" rx="16" fill={EXPLAINER_PALETTE.accentRed} stroke={INK} strokeWidth="3.5" />
          <circle cx="-122" cy="57" r="14" fill={EXPLAINER_PALETTE.highlightYellow} stroke={INK} strokeWidth="3" />
        </g>
      </g>

      {/* Left Rope Gripper Jaw */}
      <line x1="205" y1="110" x2="205" y2="730" stroke={EXPLAINER_PALETTE.coolBlue} strokeWidth="10" />
      <rect
        x={locked ? 182 : 158}
        y="335"
        width="48"
        height="72"
        rx="10"
        fill={EXPLAINER_PALETTE.highlightYellow}
        stroke={INK}
        strokeWidth="3.5"
      />
    </svg>
  );
};

/** Close-up 2.5D Otis Wedge Safety Clamp biting T-Section Steel Guide Rail */
const WedgeClampDiagram25D: React.FC<{
  engage: number; // 0 (open) .. 1 (biting tight)
  showGravity?: boolean;
}> = ({ engage, showGravity = false }) => {
  const frame = useCurrentFrame();
  const wedgeLift = interpolate(engage, [0, 1], [0, -76]);
  const wedgeIn = interpolate(engage, [0, 1], [0, 26]);
  const dashOffset = -(frame * 4);

  return (
    <svg
      width="920"
      height="820"
      viewBox="0 0 920 820"
      style={{ position: "absolute", top: 610, left: 80 }}
    >
      {/* Vertical T-Section Steel Guide Rail (Center) */}
      <rect x="370" y="30" width="180" height="760" fill="#B4BDBD" stroke={INK} strokeWidth="3.5" />
      <rect x="434" y="30" width="52" height="760" fill="#91999A" stroke={INK} strokeWidth="3.5" />

      {/* Dark Tapered Clamp Housing (Cutaway Front) */}
      <polygon
        points="200,260 236,232 724,232 688,260"
        fill="#4B5253"
        stroke={INK}
        strokeWidth="3.5"
      />
      <rect
        x="200"
        y="260"
        width="488"
        height="340"
        rx="18"
        fill="#303537"
        stroke={INK}
        strokeWidth="4"
      />
      {/* Inner Tapered Cavity */}
      <polygon
        points="250,296 638,296 672,566 216,566"
        fill="#1E1E1E"
        stroke={INK}
        strokeWidth="3"
      />
      {/* Re-draw Center Steel Rail Blade on top of cavity */}
      <rect x="434" y="260" width="52" height="340" fill="#91999A" stroke={INK} strokeWidth="3.5" />

      {/* Yellow Mechanical Pull Linkage lifting wedges */}
      <g transform={`translate(0, ${wedgeLift})`}>
        <rect x="280" y="176" width="328" height="24" rx="8" fill={EXPLAINER_PALETTE.highlightYellow} stroke={INK} strokeWidth="3.5" />
        <line x1="340" y1="200" x2="340" y2="380" stroke={EXPLAINER_PALETTE.highlightYellow} strokeWidth="14" />
        <line x1="548" y1="200" x2="548" y2="380" stroke={EXPLAINER_PALETTE.highlightYellow} strokeWidth="14" />
      </g>

      {/* Left Red Serrated Steel Wedge */}
      <g transform={`translate(${wedgeIn}, ${wedgeLift})`}>
        <polygon
          points="286,548 408,548 408,358 342,358"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="392" y1={378 + i * 36} x2="408" y2={378 + i * 36} stroke={INK} strokeWidth="3" />
        ))}
      </g>

      {/* Right Red Serrated Steel Wedge */}
      <g transform={`translate(${-wedgeIn}, ${wedgeLift})`}>
        <polygon
          points="602,548 480,548 480,358 546,358"
          fill={EXPLAINER_PALETTE.accentRed}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="480" y1={378 + i * 36} x2="496" y2={378 + i * 36} stroke={INK} strokeWidth="3" />
        ))}
      </g>

      {/* Downward Gravity Arrows */}
      {showGravity ? (
        <g stroke={EXPLAINER_PALETTE.accentRed} strokeWidth="8" strokeLinecap="round" strokeDasharray="18 12" strokeDashoffset={dashOffset}>
          <line x1="130" y1="220" x2="130" y2="540" />
          <line x1="790" y1="220" x2="790" y2="540" />
          <polyline points="108,510 130,545 152,510" fill="none" strokeDasharray="none" />
          <polyline points="768,510 790,545 812,510" fill="none" strokeDasharray="none" />
        </g>
      ) : null}
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/*                            30 SCENES (<= 149f)                             */
/* -------------------------------------------------------------------------- */

const S01aHook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Di film aksi:" headlineAccent="langsung jatuh?" eyebrow="MITOS FILM" badgeText="ILUSTRASI" badgeTone="orange" />
      <ShaftDiagram25D
        wallOpen={0.18}
        carY={interpolate(frame, [0, 89], [0.22, 0.72])}
        cablesSnapped
        speedLines
        cameraScale={interpolate(frame, [0, 89], [0.96, 1.03])}
      />
    </PaperStage>
  );
};

const S01bHookDrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Meluncur bebas" headlineAccent="kayak batu?" eyebrow="MITOS FILM" badgeText="9,8 M/S²" badgeTone="red" />
      <ShaftDiagram25D
        wallOpen={0.35}
        carY={interpolate(frame, [0, 89], [0.55, 0.92])}
        cablesSnapped
        speedLines
        cameraScale={interpolate(frame, [0, 89], [1.02, 1.06])}
      />
      <InfoCard
        label="ADEGAN FILM AKSI"
        value="Kabel putus = jatuh bebas"
        subLine="Bikin orang parno tiap naik lift gedung tinggi"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S02aReality: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Di dunia nyata:" headlineAccent="hampir mustahil" eyebrow="FAKTA TEKNIK" badgeText="LIFT MODERN" badgeTone="blue" />
      <ShaftDiagram25D wallOpen={0} carY={0.48} cameraScale={interpolate(frame, [0, 84], [1.03, 0.97])} />
      <SpeechBubble text="Cuma 1 kabel?" tailSide="left" delayFrames={8} style={{ position: "absolute", top: 335, left: 72 }} />
      <SpeechBubble text="Mati lampu jatuh?" tailSide="right" delayFrames={22} style={{ position: "absolute", top: 430, right: 72 }} />
    </PaperStage>
  );
};

const S02bRealitySafe: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Pengaman" headlineAccent="berlapis-lapis" eyebrow="FAKTA TEKNIK" badgeText="4 LAPIS" badgeTone="blue" />
      <ShaftDiagram25D wallOpen={interpolate(frame, [0, 84], [0, 0.45])} carY={0.48} sheaveAngle={frame * 2} />
      <InfoCard
        label="KECELAKAAN KABEL PUTUS"
        value="Nyaris 0%"
        subLine="Lift modern punya 4 sistem pengaman independen"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S03KitaBongkar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Semua kabel" headlineAccent="putus sekaligus?" eyebrow="KITA BONGKAR" badgeText="CUTAWAY" badgeTone="orange" />
      <ShaftDiagram25D
        wallOpen={interpolate(frame, [0, 95], [0.45, 1], { extrapolateRight: "clamp" })}
        carY={0.48}
        sheaveAngle={frame * 2}
        cameraScale={interpolate(frame, [0, 144], [0.98, 1.04])}
      />
      <CalloutLabel text="MESIN + REM" number={2} delayFrames={36} style={{ position: "absolute", top: 580, right: 64 }} />
      <CalloutLabel text="KABEL BAJA" number={1} delayFrames={22} style={{ position: "absolute", top: 760, left: 64 }} />
      <CalloutLabel text="REM BAJI" number={3} tone="red" delayFrames={50} style={{ position: "absolute", top: 1180, left: 64 }} />
    </PaperStage>
  );
};

const S04aLayer1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 1:" headlineAccent="bukan 1 kabel" eyebrow="REDUNDANSI KABEL" badgeText="LAPIS 1" badgeTone="blue" />
      <ShaftDiagram25D
        carY={0.56}
        cableCount={6}
        sheaveAngle={frame * 2}
        cameraScale={interpolate(frame, [0, 79], [1.08, 1.18])}
        cameraShiftY={120}
      />
    </PaperStage>
  );
};

const S04bMultiCable: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Bukan digantung" headlineAccent="satu tali saja" eyebrow="REDUNDANSI KABEL" badgeText="BAJA PILIN" badgeTone="blue" />
      <ShaftDiagram25D
        carY={0.56}
        cableCount={6}
        sheaveAngle={frame * 2}
        cameraScale={interpolate(frame, [0, 79], [1.18, 1.24])}
        cameraShiftY={130}
      />
      <InfoCard
        label="SISTEM GANTUNG"
        value="Multi-kabel paralel"
        subLine="Tiap kabel terpasang independen di puncak kabin"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S05aRopes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="4 sampai 8" headlineAccent="kabel baja pilin" eyebrow="TOPANGAN UTAMA" badgeText="LAPIS 1" badgeTone="orange" />
      <ShaftDiagram25D
        carY={interpolate(frame, [0, 92], [0.58, 0.42])}
        cableCount={6}
        sheaveAngle={frame * 3}
        cameraScale={1.06}
      />
      <CalloutLabel text="6 KABEL BAJA" delayFrames={10} style={{ position: "absolute", top: 790, left: 72 }} />
    </PaperStage>
  );
};

const S05bCounterweight: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Dibantu" headlineAccent="bandul penyeimbang" eyebrow="TOPANGAN UTAMA" badgeText="COUNTERWEIGHT" badgeTone="blue" />
      <ShaftDiagram25D
        carY={interpolate(frame, [0, 91], [0.42, 0.56])}
        cableCount={6}
        sheaveAngle={-frame * 3}
        cameraScale={1.06}
      />
      <CalloutLabel text="BANDUL PENYEIMBANG" tone="blue" delayFrames={8} style={{ position: "absolute", top: 930, right: 56 }} />
      <InfoCard
        label="PENYEIMBANG BEBAN"
        value="≈ 40–50% berat penuh"
        subLine="Motor nggak kerja berat · kabel jauh lebih awet"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S06aSingleCable: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Cuma 1 kabel" headlineAccent="tetap kuat!" eyebrow="FAKTOR KEAMANAN" badgeText="8–12× LIPAT" badgeTone="orange" />
      <ShaftDiagram25D
        carY={0.5}
        cableCount={6}
        highlightSingleCable
        cameraScale={interpolate(frame, [0, 82], [1.05, 1.12])}
      />
      <CalloutLabel text="1 KABEL SAJA CUKUP" delayFrames={8} style={{ position: "absolute", top: 760, left: 72 }} />
    </PaperStage>
  );
};

const S06bLoadCompare: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Kuat tahan" headlineAccent="kabin penuh" eyebrow="FAKTOR KEAMANAN" badgeText="STANDAR EN 81" badgeTone="blue" />
      <ShaftDiagram25D carY={0.52} cableCount={6} highlightSingleCable cameraScale={0.96} cameraShiftY={90} />
      <BarComparisonCard
        title="DAYA TAHAN vs BEBAN PENUH"
        items={[
          { label: "BEBAN", percent: 38, color: EXPLAINER_PALETTE.accentRed },
          { label: "1 KABEL", percent: 94, color: EXPLAINER_PALETTE.coolBlue },
        ]}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S07aEmBrake: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 2:" headlineAccent="rem terbalik" eyebrow="MESIN PENGGERAK ATAS" badgeText="LAPIS 2" badgeTone="orange" />
      <EmBrakeDiagram25D powerOn clamped={false} />
      <CalloutLabel text="RODA REM MESIN" delayFrames={10} style={{ position: "absolute", top: 690, left: 64 }} />
      <CalloutLabel text="SEPATU REM" tone="red" delayFrames={20} style={{ position: "absolute", top: 1090, right: 64 }} />
    </PaperStage>
  );
};

const S07bEmBrakeExplain: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Rem elektro-" headlineAccent="magnetik" eyebrow="MESIN PENGGERAK ATAS" badgeText="FAIL-SAFE" badgeTone="blue" />
      <EmBrakeDiagram25D powerOn clamped={false} />
      <InfoCard
        label="CARA KERJA TERBALIK"
        value="Listrik = buka rem"
        subLine="Selama listrik nyala, magnet menahan pegas agar terbuka"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S08aPowerCut: React.FC = () => {
  const frame = useCurrentFrame();
  const clamped = frame > 28;
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Pas mati lampu:" headlineAccent="otomatis ngunci!" eyebrow="FAIL-SAFE BRAKE" badgeText="MATI LAMPU" badgeTone="red" />
      <EmBrakeDiagram25D powerOn={!clamped} clamped={clamped} />
      <GaugeCard
        label="ARUS LISTRIK SOLENOID"
        fromProgress={0.85}
        toProgress={0.05}
        leftLabel="MATI (NGUNCI)"
        midLabel="TRANSISI"
        rightLabel="NYALA (BUKA)"
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S08bPowerCutLocked: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Pegas langsung" headlineAccent="jepit roda!" eyebrow="FAIL-SAFE BRAKE" badgeText="TERKUNCI" badgeTone="red" />
      <EmBrakeDiagram25D powerOn={false} clamped />
      <InfoCard
        label="STATUS RODA MESIN"
        value="Berhenti total"
        subLine="Mati lampu bikin lift berhenti diam, bukan meluncur"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S09WorstCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const snapPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 10, stiffness: 220 } });
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Gimana kalau" headlineAccent="semua putus?" eyebrow="SKENARIO TERBURUK" badgeText="DARURAT" badgeTone="red" />
      <ShaftDiagram25D
        carY={interpolate(frame, [20, 135], [0.42, 0.68], { extrapolateLeft: "clamp" })}
        cablesSnapped={frame >= 22}
        speedLines={frame >= 30}
      />
      {frame >= 24 ? (
        <div
          style={{
            position: "absolute",
            top: 480,
            left: 0,
            right: 0,
            textAlign: "center",
            transform: `rotate(-7deg) scale(${interpolate(snapPop, [0, 1], [0.5, 1])})`,
            fontFamily: INTER_TIGHT,
            fontWeight: 900,
            fontSize: 124,
            color: EXPLAINER_PALETTE.paper,
            WebkitTextStroke: `7px ${EXPLAINER_PALETTE.accentRed}`,
            letterSpacing: "-0.04em",
          }}
        >
          KLAK!
        </div>
      ) : null}
    </PaperStage>
  );
};

const S10aGovernorIntro: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 3:" headlineAccent="governor" eyebrow="PENGATUR KECEPATAN" badgeText="LAPIS 3" badgeTone="orange" />
      <GovernorDiagram25D spinSpeed={3.5} flyout={0.05} locked={false} />
      <CalloutLabel text="RODA GOVERNOR" delayFrames={8} style={{ position: "absolute", top: 650, left: 64 }} />
    </PaperStage>
  );
};

const S10bGovernorTop: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Terpasang di" headlineAccent="puncak lorong" eyebrow="PENGATUR KECEPATAN" badgeText="MEKANIS" badgeTone="blue" />
      <GovernorDiagram25D spinSpeed={4.5} flyout={0.12} locked={false} />
      <InfoCard
        label="FUNGSI GOVERNOR"
        value="Sensor kecepatan mekanis"
        subLine="Memantau laju kabin terus-menerus tanpa butuh listrik"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S11SeparateRope: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Ada kabel" headlineAccent="terpisah" eyebrow="KABEL GOVERNOR" badgeText="INDEPENDEN" badgeTone="blue" />
      <ShaftDiagram25D
        carY={interpolate(frame, [0, 144], [0.45, 0.62])}
        cablesSnapped
        showGovernorRope
        cameraScale={1.08}
      />
      <CalloutLabel text="KABEL GOVERNOR (TERPISAH)" tone="blue" delayFrames={10} style={{ position: "absolute", top: 690, left: 56 }} />
      <InfoCard
        label="JIKA KABEL UTAMA PUTUS"
        value="Kabel governor tetap utuh"
        subLine="Ikut berputar seiring kecepatan turun kabin tiap detik"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S12aOverspeed: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Turun +25%" headlineAccent="terlalu cepat!" eyebrow="DETEKSI OVERSPEED" badgeText="+25% LIMIT" badgeTone="red" />
      <GovernorDiagram25D
        spinSpeed={9}
        flyout={interpolate(frame, [0, 108], [0.15, 0.65])}
        locked={false}
      />
      <GaugeCard
        label="KECEPATAN TURUN KABIN"
        fromProgress={0.38}
        toProgress={0.94}
        leftLabel="NORMAL"
        midLabel="BATAS AMAN"
        rightLabel="+25% OVERSPEED"
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S12bCentrifugal: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Gaya sentrifugal" headlineAccent="lempar bandul!" eyebrow="DETEKSI OVERSPEED" badgeText="SENTRIFUGAL" badgeTone="orange" />
      <GovernorDiagram25D
        spinSpeed={12}
        flyout={interpolate(frame, [0, 108], [0.65, 1])}
        locked={false}
      />
      <CalloutLabel text="BANDUL SENTRIFUGAL" tone="red" delayFrames={8} style={{ position: "absolute", top: 680, right: 64 }} />
    </PaperStage>
  );
};

const S13GovernorLock: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Roda governor" headlineAccent="langsung ngunci!" eyebrow="PENGUNCI MENDADAK" badgeText="TERKUNCI" badgeTone="red" />
      <GovernorDiagram25D spinSpeed={0} flyout={1} locked />
      <CalloutLabel text="PENJEPIT KABEL" delayFrames={8} style={{ position: "absolute", top: 960, left: 56 }} />
      <InfoCard
        label="STATUS GOVERNOR"
        value="Roda & kabel terkunci mati"
        subLine="Kabel pengaman berhenti mendadak saat kabin masih turun"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S14aLinkagePull: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Tarikan kabel" headlineAccent="angkat tuas!" eyebrow="AKTIVASI REM BAJI" badgeText="MEKANIS" badgeTone="orange" />
      <WedgeClampDiagram25D engage={interpolate(frame, [0, 89], [0, 0.55])} />
      <CalloutLabel text="TUAS PENGUNGKIT" delayFrames={8} style={{ position: "absolute", top: 700, left: 64 }} />
    </PaperStage>
  );
};

const S14bUnderCarGear: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Aktifkan rem" headlineAccent="jepit baji" eyebrow="BAWAH LANTAI LIFT" badgeText="SAFETY GEAR" badgeTone="red" />
      <WedgeClampDiagram25D engage={interpolate(frame, [0, 88], [0.55, 0.85])} />
      <InfoCard
        label="LOKASI MEKANISME"
        value="Di bawah lantai kabin"
        subLine="Tuas langsung mendorong baji baja naik ke rel pemandu"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S15aWedgeBite: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Dua baji baja" headlineAccent="gigit rel!" eyebrow="REM JEPIT BAJI" badgeText="LOCKED" badgeTone="red" />
      <WedgeClampDiagram25D engage={interpolate(frame, [0, 35], [0.82, 1], { extrapolateRight: "clamp" })} />
      <CalloutLabel text="REL PEMANDU BAJA" tone="blue" delayFrames={6} style={{ position: "absolute", top: 640, right: 64 }} />
      <CalloutLabel text="BAJI PENJEPIT" tone="red" delayFrames={16} style={{ position: "absolute", top: 1120, left: 64 }} />
    </PaperStage>
  );
};

const S15bLeftRightGrip: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Kiri & kanan" headlineAccent="jepit sekuat tenaga" eyebrow="REM JEPIT BAJI" badgeText="GESEKAN TINGGI" badgeTone="red" />
      <WedgeClampDiagram25D engage={1} />
      <InfoCard
        label="GAYA CENGKERAM"
        value="Kabin berhenti halus"
        subLine="Dua baji bergerigi mengunci kedua sisi rel lorong"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S16SelfTightening: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Makin berat," headlineAccent="makin kencang!" eyebrow="PRINSIP BAJI MERUNCING" badgeText="SELF-LOCKING" badgeTone="orange" />
      <WedgeClampDiagram25D engage={1} showGravity />
      <InfoCard
        label="EFEK GRAVITASI"
        value="Berat kabin = tenaga rem"
        subLine="Gravitasi justru memaksa baji masuk makin dalam ke rongga sempit"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S17aOtisHistory: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Temuan Elisha" headlineAccent="Otis · 1852" eyebrow="SEJARAH TEKNIK" badgeText="170+ TAHUN" badgeTone="blue" />
      <WedgeClampDiagram25D engage={1} />
      <InfoCard
        label="ELISHA GRAVES OTIS"
        value="1852 · Crystal Palace"
        subLine="Mendemokan langsung dengan memotong kabel lift yang ia naiki"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S17bZeroElectricity: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Murni mekanis" headlineAccent="tanpa listrik!" eyebrow="PRINSIP KEAMANAN" badgeText="0% LISTRIK" badgeTone="orange" />
      <WedgeClampDiagram25D engage={1} showGravity />
      <InfoCard
        label="KENAPA SUPER ANDAL?"
        value="Nggak butuh sensor/CPU"
        subLine="Fisika murni: sentrifugal + tuas + baji meruncing"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S18PitBuffer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 4:" headlineAccent="peredam dasar" eyebrow="BANTALAN TERAKHIR" badgeText="LAPIS 4" badgeTone="orange" />
      <ShaftDiagram25D
        carY={interpolate(frame, [0, 144], [0.76, 0.86])}
        clampsActive
        cameraScale={1.26}
        cameraShiftY={-250}
      />
      <CalloutLabel text="PEREDAM HIDROLIK" delayFrames={10} style={{ position: "absolute", top: 1210, right: 64 }} />
      <InfoCard
        label="PENGAMAN TERAKHIR"
        value="Piston oli hidrolik"
        subLine="Menyerap benturan di dasar lorong bila kabin melampaui lantai 1"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S19Finale: React.FC = () => {
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Selamat!" headlineAccent="kamu sudah tahu" eyebrow="4 LAPIS PENGAMAN LIFT" badgeText="AMAN ✓" badgeTone="blue" />
      <ChecklistCard
        rows={[
          { text: "4–8 kabel baja paralel (1 cukup)", source: "LAPIS 1" },
          { text: "Rem elektromagnetik fail-safe", source: "LAPIS 2" },
          { text: "Governor + rem jepit baji Otis", source: "LAPIS 3" },
          { text: "Peredam hidrolik dasar lorong", source: "LAPIS 4" },
        ]}
        staggerFrames={14}
        startFrame={6}
        style={{ position: "absolute", top: 320, left: 64, right: 64 }}
      />
      <ShaftDiagram25D carY={0.48} clampsActive cameraScale={0.68} cameraShiftY={240} />
    </PaperStage>
  );
};

/* -------------------------------------------------------------------------- */
/*                         TIMELINE & SFX WIRING                              */
/* -------------------------------------------------------------------------- */

const LIFT_EXPLAINER_SCENES: VideoSceneSpec[] = [
  { id: "01a-hook", durationInFrames: 89, render: () => <S01aHook /> },
  { id: "01b-hook-drop", durationInFrames: 89, render: () => <S01bHookDrop /> },
  { id: "02a-reality", durationInFrames: 84, render: () => <S02aReality /> },
  { id: "02b-reality-safe", durationInFrames: 84, render: () => <S02bRealitySafe /> },
  { id: "03-kita-bongkar", durationInFrames: 144, render: () => <S03KitaBongkar /> },
  { id: "04a-layer1", durationInFrames: 79, render: () => <S04aLayer1 /> },
  { id: "04b-multi-cable", durationInFrames: 79, render: () => <S04bMultiCable /> },
  { id: "05a-ropes", durationInFrames: 92, render: () => <S05aRopes /> },
  { id: "05b-counterweight", durationInFrames: 91, render: () => <S05bCounterweight /> },
  { id: "06a-single-cable", durationInFrames: 82, render: () => <S06aSingleCable /> },
  { id: "06b-load-compare", durationInFrames: 81, render: () => <S06bLoadCompare /> },
  { id: "07a-em-brake", durationInFrames: 84, render: () => <S07aEmBrake /> },
  { id: "07b-em-brake-explain", durationInFrames: 84, render: () => <S07bEmBrakeExplain /> },
  { id: "08a-power-cut", durationInFrames: 91, render: () => <S08aPowerCut /> },
  { id: "08b-power-cut-locked", durationInFrames: 91, render: () => <S08bPowerCutLocked /> },
  { id: "09-worst-case", durationInFrames: 135, render: () => <S09WorstCase /> },
  { id: "10a-governor-intro", durationInFrames: 79, render: () => <S10aGovernorIntro /> },
  { id: "10b-governor-top", durationInFrames: 79, render: () => <S10bGovernorTop /> },
  { id: "11-separate-rope", durationInFrames: 144, render: () => <S11SeparateRope /> },
  { id: "12a-overspeed", durationInFrames: 108, render: () => <S12aOverspeed /> },
  { id: "12b-centrifugal", durationInFrames: 108, render: () => <S12bCentrifugal /> },
  { id: "13-governor-lock", durationInFrames: 130, render: () => <S13GovernorLock /> },
  { id: "14a-linkage-pull", durationInFrames: 89, render: () => <S14aLinkagePull /> },
  { id: "14b-under-car-gear", durationInFrames: 88, render: () => <S14bUnderCarGear /> },
  { id: "15a-wedge-bite", durationInFrames: 84, render: () => <S15aWedgeBite /> },
  { id: "15b-left-right-grip", durationInFrames: 84, render: () => <S15bLeftRightGrip /> },
  { id: "16-self-tightening", durationInFrames: 149, render: () => <S16SelfTightening /> },
  { id: "17a-otis-history", durationInFrames: 91, render: () => <S17aOtisHistory /> },
  { id: "17b-zero-electricity", durationInFrames: 91, render: () => <S17bZeroElectricity /> },
  { id: "18-pit-buffer", durationInFrames: 144, render: () => <S18PitBuffer /> },
  { id: "19-finale", durationInFrames: 138, render: () => <S19Finale /> },
];

const SFX_CUES: SfxCue[] = [
  { src: `${SFX_BASE}/cable-snap.wav`, atSec: 1.4, volume: 0.34 },
  { src: `${SFX_BASE}/whoosh-open.wav`, atSec: 15.36, volume: 0.32 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 21.6, volume: 0.28 },
  { src: `${SFX_BASE}/metal-clamp.wav`, atSec: 39.6, volume: 0.34 },
  { src: `${SFX_BASE}/cable-snap.wav`, atSec: 45.5, volume: 0.38 },
  { src: `${SFX_BASE}/beep-alarm.wav`, atSec: 60.0, volume: 0.24 },
  { src: `${SFX_BASE}/metal-clamp.wav`, atSec: 66.8, volume: 0.36 },
  { src: `${SFX_BASE}/metal-clamp.wav`, atSec: 77.2, volume: 0.38 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 93.6, volume: 0.28 },
  { src: `${SFX_BASE}/success-chime.wav`, atSec: 98.3, volume: 0.34 },
];

const LiftThumbnailHero: React.FC = () => (
  <svg width="560" height="620" viewBox="0 0 560 620">
    {/* Shaft frame */}
    <rect x="70" y="20" width="420" height="580" rx="20" fill="#CCD1D0" stroke={INK} strokeWidth="6" />
    {/* Guide rails */}
    <rect x="114" y="24" width="22" height="572" fill="#91999A" stroke={INK} strokeWidth="4" />
    <rect x="424" y="24" width="22" height="572" fill="#91999A" stroke={INK} strokeWidth="4" />
    {/* Snapped cables */}
    {[230, 260, 290, 320].map((x, i) => (
      <line key={i} x1={x} y1="24" x2={x + (i % 2 === 0 ? -14 : 14)} y2="128" stroke="#4B5253" strokeWidth="6" strokeLinecap="round" />
    ))}
    {/* Elevator car */}
    <rect x="150" y="190" width="260" height="270" rx="14" fill={EXPLAINER_PALETTE.cardWhite} stroke={INK} strokeWidth="6" />
    <rect x="176" y="216" width="100" height="220" fill="#A6BFD1" stroke={INK} strokeWidth="4" />
    <rect x="284" y="216" width="100" height="220" fill="#8FB0C6" stroke={INK} strokeWidth="4" />
    {/* Red wedge clamps biting rails */}
    <rect x="96" y="420" width="54" height="66" rx="10" fill={EXPLAINER_PALETTE.accentRed} stroke={INK} strokeWidth="5" />
    <rect x="410" y="420" width="54" height="66" rx="10" fill={EXPLAINER_PALETTE.accentRed} stroke={INK} strokeWidth="5" />
  </svg>
);

export const LiftKabelPutusExplainer: React.FC = () => {
  return (
    <VideoShell
      thumbnail={
        <ThumbnailFrame
          titleLead="Lift nggak jatuh meski"
          titleAccent="kabelnya putus?"
          cueBadge="EXPLAINER"
          hero={<LiftThumbnailHero />}
        />
      }
      scenes={LIFT_EXPLAINER_SCENES}
      words={WORDS}
      voiceoverSrc={VO_SRC}
      sfxCues={SFX_CUES}
    />
  );
};
