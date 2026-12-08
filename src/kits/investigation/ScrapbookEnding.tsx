import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { ANTON, COURIER_PRIME } from "../../core/fonts";
import { computeBreathing, computeEntrance } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type ScrapbookCard = {
  imageSrc: string;
  caption?: string;
  rotationDeg?: number;
};

export type ScrapbookEndingProps = {
  cards: ScrapbookCard[];
  headline: string;
  subline?: string;
  delayFrames?: number;
};

const CARD_SLOTS = [
  { top: 320, left: 60, width: 420, height: 290, rot: -6, from: "L" as const },
  { top: 280, right: 60, width: 420, height: 290, rot: 5, from: "R" as const },
  { top: 650, left: 85, width: 400, height: 270, rot: 4, from: "L" as const },
  { top: 640, right: 80, width: 400, height: 270, rot: -5, from: "R" as const },
];

/**
 * Port of vox-director/scripts/mg_scrapbook.py build_ending():
 * Arranges tilted scissor-cut photo cards around a bold ANTON closing headline
 * and subtitle banner.
 */
export const ScrapbookEnding: React.FC<ScrapbookEndingProps> = ({
  cards,
  headline,
  subline,
  delayFrames = 3,
}) => {
  const frame = useCurrentFrame();
  const titleEnt = computeEntrance(frame, {
    mode: "slap",
    delayFrames: delayFrames + 12,
    durationFrames: 12,
    baseRotate: -1.2,
  });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {cards.slice(0, 4).map((card, i) => {
        const slot = CARD_SLOTS[i % CARD_SLOTS.length];
        const ent = computeEntrance(frame, {
          mode: "fly_in",
          from: slot.from,
          delayFrames: delayFrames + i * 4,
          durationFrames: 14,
          baseRotate: card.rotationDeg ?? slot.rot,
          spinDeg: 6,
          distancePx: 320,
        });
        const breath = computeBreathing(frame, i + 4, 0.5, 0.008);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: slot.top,
              left: slot.left,
              right: slot.right,
              width: slot.width,
              backgroundColor: COLLAGE_SWATCHES.newsprint,
              padding: 10,
              border: `7px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
              boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
              opacity: ent.opacity,
              transform: `translate(${ent.translateX.toFixed(1)}px, ${ent.translateY.toFixed(1)}px) scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
            }}
          >
            <Img
              src={staticFile(card.imageSrc)}
              style={{
                width: "100%",
                height: slot.height - 46,
                objectFit: "cover",
                display: "block",
                filter: "contrast(1.08) saturate(0.88)",
              }}
            />
            {card.caption ? (
              <div
                style={{
                  marginTop: 8,
                  fontFamily: COURIER_PRIME,
                  fontWeight: 700,
                  fontSize: 17,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: COLLAGE_SWATCHES.ink,
                  textAlign: "center",
                }}
              >
                {card.caption}
              </div>
            ) : null}
          </div>
        );
      })}

      {/* Center-lower payoff headline banner */}
      <div
        style={{
          position: "absolute",
          top: 990,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: titleEnt.opacity,
          transform: `scale(${titleEnt.scale.toFixed(4)}) rotate(${titleEnt.rotate.toFixed(2)}deg)`,
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: COLLAGE_SWATCHES.newsprint,
            padding: "22px 38px",
            border: `6px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
            boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
            clipPath:
              "polygon(0% 4%, 5% 0%, 96% 2%, 100% 7%, 98% 95%, 94% 100%, 3% 98%, 0% 93%)",
          }}
        >
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 64,
              lineHeight: 0.98,
              color: COLLAGE_SWATCHES.ink,
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            {headline}
          </div>
          {subline ? (
            <div
              style={{
                marginTop: 10,
                fontFamily: COURIER_PRIME,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "0.08em",
                color: COLLAGE_SWATCHES.stampRed,
                textTransform: "uppercase",
                textAlign: "center",
              }}
            >
              {subline}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
