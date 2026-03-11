import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const BrandIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, from: 0, to: 1, durationInFrames: 40 });
  const logoOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const taglineOpacity = interpolate(frame, [35, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const taglineY = interpolate(frame, [35, 55], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subtitleOpacity = interpolate(frame, [55, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #1a2a1a 50%, #2d1b00 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Georgia, serif",
      }}
    >
      {/* Decorative circles */}
      <div style={{
        position: "absolute",
        width: 600,
        height: 600,
        borderRadius: "50%",
        border: "1px solid rgba(15,163,177,0.15)",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }} />
      <div style={{
        position: "absolute",
        width: 400,
        height: 400,
        borderRadius: "50%",
        border: "1px solid rgba(245,166,35,0.2)",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }} />

      {/* Logo / Brand name */}
      <div style={{
        opacity: logoOpacity,
        transform: `scale(${logoScale})`,
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 90,
          fontWeight: "bold",
          color: "#0FA3B1",
          letterSpacing: 12,
          textTransform: "uppercase",
          textShadow: "0 0 40px rgba(15,163,177,0.6)",
        }}>
          TRADISC
        </div>
        <div style={{
          width: 200,
          height: 3,
          background: "linear-gradient(90deg, transparent, #F5A623, transparent)",
          margin: "12px auto",
        }} />
      </div>

      {/* Tagline */}
      <div style={{
        opacity: taglineOpacity,
        transform: `translateY(${taglineY}px)`,
        marginTop: 20,
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 32,
          color: "#F5A623",
          letterSpacing: 6,
          textTransform: "uppercase",
          fontWeight: 300,
        }}>
          DISCOVER AFRICA
        </div>
      </div>

      {/* Subtitle */}
      <div style={{
        opacity: subtitleOpacity,
        marginTop: 24,
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 18,
          color: "rgba(255,255,255,0.65)",
          letterSpacing: 2,
          fontStyle: "italic",
        }}>
          Rich Cultural Heritage · Vibrant Communities · Ancient Traditions
        </div>
      </div>
    </AbsoluteFill>
  );
};
