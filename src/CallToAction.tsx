import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const headlineOpacity = interpolate(frame, [15, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const headlineScale = spring({ frame: frame - 15, fps, from: 0.8, to: 1, durationInFrames: 30 });
  const barOpacity = interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const barWidth = interpolate(frame, [40, 70], [0, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const urlOpacity = interpolate(frame, [75, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0FA3B1 0%, #0a7a87 40%, #0a1628 100%)",
      fontFamily: "Georgia, serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      {/* Background pattern dots */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          left: `${(i * 7 + 5) % 100}%`,
          top: `${(i * 13 + 10) % 100}%`,
        }} />
      ))}

      {/* Headline */}
      <div style={{
        opacity: headlineOpacity,
        transform: `scale(${headlineScale})`,
        textAlign: "center",
        marginBottom: 40,
      }}>
        <div style={{
          fontSize: 56,
          fontWeight: "bold",
          color: "#ffffff",
          textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          lineHeight: 1.2,
        }}>
          Your African Adventure<br />Starts Here
        </div>
      </div>

      {/* Search bar */}
      <div style={{
        opacity: barOpacity,
        width: barWidth,
        height: 60,
        background: "rgba(255,255,255,0.95)",
        borderRadius: 50,
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 16,
        overflow: "hidden",
        boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
      }}>
        <span style={{ fontSize: 22 }}>🔍</span>
        <span style={{
          color: "#999",
          fontSize: 18,
          fontFamily: "sans-serif",
          fontStyle: "italic",
        }}>
          Search destinations across Africa...
        </span>
      </div>

      {/* CTA button */}
      <div style={{
        opacity: ctaOpacity,
        marginTop: 36,
        background: "#F5A623",
        color: "#ffffff",
        fontSize: 20,
        fontWeight: "bold",
        padding: "16px 48px",
        borderRadius: 50,
        letterSpacing: 2,
        textTransform: "uppercase",
        boxShadow: "0 4px 20px rgba(245,166,35,0.5)",
      }}>
        Explore Now
      </div>

      {/* URL */}
      <div style={{
        opacity: urlOpacity,
        marginTop: 40,
        fontSize: 22,
        color: "rgba(255,255,255,0.9)",
        letterSpacing: 3,
        textTransform: "lowercase",
      }}>
        tradisc.com
      </div>
    </AbsoluteFill>
  );
};
