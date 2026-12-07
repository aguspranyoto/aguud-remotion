import React from "react";
import { interpolate } from "remotion";
import { INTER, JETBRAINS_MONO } from "../../core/fonts";
import { InspectorCard, KITABEDAH_PALETTE } from "../../kits/explainer";

export type TokenCryptoCardMode =
  | "locked"
  | "unlocking"
  | "unlocked"
  | "wrong-key"
  | "typo"
  | "duplicate"
  | "accepted";

export type TokenCryptoCardProps = {
  mode: TokenCryptoCardMode;
  /** 0..1 key slide-in progress for unlocking mode */
  keyProgress?: number;
  /** Optional highlight of ISI or DIBUAT column */
  highlightField?: "isi" | "dibuat" | null;
  /** Skip entrance spring when transitioning seamlessly between scenes */
  instant?: boolean;
};

export const TokenCryptoCard: React.FC<TokenCryptoCardProps> = ({
  mode,
  keyProgress = 0,
  highlightField = null,
  instant = false,
}) => {
  const isError = mode === "wrong-key" || mode === "typo";
  const isUnlocked =
    mode === "unlocked" || mode === "duplicate" || mode === "accepted";

  const codeGroups =
    mode === "wrong-key"
      ? ["7279", "1067", "8153", "7880", "1498"]
      : mode === "typo"
        ? ["5057", "9845", "6931", "5668", "9276"]
        : ["5174", "2093", "8816", "0452", "7731"];

  const statusTitle =
    mode === "wrong-key"
      ? "Kunci nggak cocok"
      : mode === "typo"
        ? "Isinya acak"
        : isUnlocked
          ? "Terbuka"
          : "Terkunci";

  const isiText = isError ? "#%&!" : isUnlocked ? "32,6 kWh" : "???";
  const dibuatText = isError ? "?&#%" : isUnlocked ? "15-10 · 15:57" : "???";

  const showKey =
    mode === "unlocking" ||
    mode === "unlocked" ||
    mode === "wrong-key" ||
    mode === "typo" ||
    mode === "duplicate" ||
    mode === "accepted";

  const keyOffsetX =
    mode === "unlocking" ? interpolate(keyProgress, [0, 1], [70, 0]) : 0;

  const verdict =
    mode === "accepted"
      ? "DITERIMA · +32,6 kWh"
      : mode === "duplicate"
        ? "DITOLAK: sudah pernah dipakai"
        : isError
          ? "DITOLAK: kode cek nggak cocok"
          : undefined;

  const tone =
    mode === "accepted"
      ? "success"
      : isError || mode === "duplicate"
        ? "error"
        : "neutral";

  return (
    <InspectorCard
      eyebrow="DI DALAM OTAK METERAN"
      tone={tone}
      verdict={verdict}
      top={410}
      instant={instant}
    >
      {/* 20-digit dark code bar */}
      <div
        style={{
          backgroundColor: isError ? "#4E1D20" : "#1F2024",
          borderRadius: 14,
          padding: "14px 22px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: JETBRAINS_MONO,
          fontWeight: 800,
          fontSize: 33,
          letterSpacing: "0.04em",
          color: isError ? "#FFB8BA" : "#F4D44C",
        }}
      >
        {codeGroups.map((grp, idx) => (
          <span key={idx}>{grp}</span>
        ))}
      </div>

      {/* Lock + Key status row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width={44} height={44} viewBox="0 0 36 36" fill="none">
            <path
              d={
                isUnlocked
                  ? "M12 16V11a6 6 0 0 1 11.4-2.5"
                  : "M12 16V11a6 6 0 0 1 12 0v5"
              }
              stroke={
                isError
                  ? KITABEDAH_PALETTE.red
                  : isUnlocked
                    ? KITABEDAH_PALETTE.green
                    : "#2C2E33"
              }
              strokeWidth={3.4}
              strokeLinecap="round"
            />
            <rect
              x={8}
              y={16}
              width={20}
              height={16}
              rx={4}
              fill={
                isError
                  ? KITABEDAH_PALETTE.red
                  : isUnlocked
                    ? KITABEDAH_PALETTE.green
                    : "#2C2E33"
              }
            />
            <circle cx={18} cy={23.5} r={2.4} fill="#FFFFFF" />
          </svg>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: INTER,
                fontWeight: 800,
                fontSize: 28,
                lineHeight: 1.1,
                color: isError
                  ? KITABEDAH_PALETTE.red
                  : KITABEDAH_PALETTE.ink,
              }}
            >
              {statusTitle}
            </span>
            <span
              style={{
                fontFamily: JETBRAINS_MONO,
                fontWeight: 600,
                fontSize: 18,
                color: KITABEDAH_PALETTE.muted,
              }}
            >
              kunci khusus meter{" "}
              <strong style={{ color: KITABEDAH_PALETTE.ink }}>
                1234 5678 901
              </strong>
            </span>
          </div>
        </div>

        {showKey ? (
          <div
            style={{
              transform: `translateX(${keyOffsetX.toFixed(1)}px)`,
              opacity: mode === "unlocking" ? Math.min(1, keyProgress * 1.4) : 1,
            }}
          >
            <svg width={76} height={36} viewBox="0 0 76 36" fill="none">
              <circle
                cx={58}
                cy={18}
                r={11}
                stroke={isError ? "#B5B9C0" : "#D49B1A"}
                strokeWidth={5}
              />
              <path
                d="M47 18H10M18 18v9M28 18v7"
                stroke={isError ? "#B5B9C0" : "#D49B1A"}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : null}
      </div>

      {/* Divider */}
      <div style={{ height: 2, backgroundColor: "rgba(22, 23, 27, 0.08)" }} />

      {/* Payload grid: ISI + DIBUAT */}
      <div style={{ display: "flex", gap: 32 }}>
        <div
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: 12,
            backgroundColor:
              highlightField === "isi"
                ? "rgba(244, 212, 76, 0.25)"
                : "transparent",
          }}
        >
          <div
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 700,
              fontSize: 17,
              color: KITABEDAH_PALETTE.muted,
              marginBottom: 6,
            }}
          >
            ISI
          </div>
          <div
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 800,
              fontSize: 38,
              color: isError
                ? KITABEDAH_PALETTE.red
                : isUnlocked
                  ? KITABEDAH_PALETTE.ink
                  : "#B0B5BC",
            }}
          >
            {isiText}
          </div>
        </div>

        <div
          style={{
            flex: 1.2,
            padding: "8px 12px",
            borderRadius: 12,
            backgroundColor:
              highlightField === "dibuat"
                ? "rgba(244, 212, 76, 0.25)"
                : "transparent",
          }}
        >
          <div
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 700,
              fontSize: 17,
              color: KITABEDAH_PALETTE.muted,
              marginBottom: 6,
            }}
          >
            DIBUAT
          </div>
          <div
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 800,
              fontSize: 38,
              color: isError
                ? KITABEDAH_PALETTE.red
                : isUnlocked
                  ? KITABEDAH_PALETTE.ink
                  : "#B0B5BC",
            }}
          >
            {dibuatText}
          </div>
        </div>
      </div>

      {/* Duplicate memory log strip */}
      {mode === "duplicate" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 700,
              fontSize: 17,
              color: KITABEDAH_PALETTE.muted,
            }}
          >
            CATATAN OTAK · 50 TOKEN TERAKHIR
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                fontFamily: JETBRAINS_MONO,
                fontWeight: 700,
                fontSize: 22,
                color: KITABEDAH_PALETTE.inkSecondary,
                backgroundColor: "#F1F3F5",
                padding: "8px 14px",
                borderRadius: 10,
              }}
            >
              13-10 · 08:41
            </span>
            <span
              style={{
                fontFamily: JETBRAINS_MONO,
                fontWeight: 800,
                fontSize: 22,
                color: "#FFFFFF",
                backgroundColor: KITABEDAH_PALETTE.red,
                padding: "8px 16px",
                borderRadius: 10,
              }}
            >
              15-10 · 15:57
            </span>
            <span
              style={{
                fontFamily: JETBRAINS_MONO,
                fontWeight: 700,
                fontSize: 22,
                color: KITABEDAH_PALETTE.muted,
                backgroundColor: "#F1F3F5",
                padding: "8px 14px",
                borderRadius: 10,
              }}
            >
              ...
            </span>
          </div>
        </div>
      ) : null}
    </InspectorCard>
  );
};
