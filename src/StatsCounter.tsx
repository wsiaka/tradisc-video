import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const stats = [
  { value: 500, suffix: "+", label: "Destinations", icon: "🌍", delay: 0 },
  { value: 10000, suffix: "+", label: "Travelers", icon: "✈️", delay: 15 },
  { value: 4.9, suffix: "", label: "Star Rating", icon: "⭐", delay: 30 },
  { value: 50, suffix: "+", label: "Awards", icon: "🏆", delay: 45 },
];

const StatCard: React.FC<{
  stat: typeof stats[0];
  frame: number;
  fps: number;
}> = ({ stat, frame, fps }) => {
  const localFrame = Math.max(0, frame - stat.delay);
  const cardOpacity = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const cardY = interpolate(localFrame, [0, 25], [50, 0], { extrapolateRight: "clamp" });
  const countProgress = interpolate(localFrame, [10, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const displayValue = stat.value < 100
    ? (stat.value * countProgress).toFixed(stat.value % 1 !== 0 ? 1 : 0)
    : Math.round(stat.value * countProgress).toLocaleString();

  return (
    <div style={{
      opacity: cardOpacity,
      transform: `translateY(${cardY}px)`,
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(15,163,177,0.4)",
      borderRadius: 16,
      padding: "36px 28px",
      textAlign: "center",
      width: 200,
      backdropFilter: "blur(10px)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>{stat.icon}</div>
      <div style={{
        fontSize: 52,
        fontWeight: "bold",
        color: "#0FA3B1",
        lineHeight: 1,
        textShadow: "0 0 20px rgba(15,163,177,0.5)",
      }}>
        {displayValue}{stat.suffix}
      </div>
      <div style={{
        fontSize: 15,
        color: "rgba(255,255,255,0.7)",
        marginTop: 10,
        letterSpacing: 2,
        textTransform: "uppercase",
      }}>
        {stat.label}
      </div>
    </div>
  );
};

export const StatsCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%)",
      fontFamily: "Georgia, serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 48,
    }}>
      <div style={{ opacity: titleOpacity, textAlign: "center" }}>
        <div style={{ fontSize: 14, color: "#F5A623", letterSpacing: 5, textTransform: "uppercase", marginBottom: 10 }}>
          BY THE NUMBERS
        </div>
        <div style={{ fontSize: 40, color: "#ffffff", fontWeight: "bold" }}>
          Why Travelers Choose Tradisc
        </div>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} frame={frame} fps={fps} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
