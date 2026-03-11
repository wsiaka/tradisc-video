import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const CulturalHeritage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgScale = interpolate(frame, [0, 120], [1.08, 1], { extrapolateRight: "clamp" });
  const overlayOpacity = interpolate(frame, [0, 30], [1, 0.55], { extrapolateRight: "clamp" });
  const headlineOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const headlineX = interpolate(frame, [20, 50], [-60, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [45, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgeOpacity = interpolate(frame, [70, 95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ fontFamily: "Georgia, serif", overflow: "hidden" }}>
      {/* Savanna background (gradient simulating golden grasslands) */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, #87CEEB 0%, #F4A460 40%, #D2691E 70%, #8B4513 100%)",
        transform: `scale(${bgScale})`,
        transformOrigin: "center center",
      }} />
      {/* Silhouette: simulated acacia tree */}
      <div style={{
        position: "absolute",
        bottom: 100,
        right: 120,
        width: 8,
        height: 220,
        background: "#2d1b00",
        borderRadius: 4,
      }} />
      <div style={{
        position: "absolute",
        bottom: 290,
        right: 40,
        width: 200,
        height: 80,
        background: "#2d1b00",
        borderRadius: "50% 50% 0 0",
      }} />
      {/* Dark overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: `rgba(10, 22, 40, ${overlayOpacity})`,
      }} />

      {/* Content */}
      <div style={{
        position: "absolute",
        left: 80,
        top: "50%",
        transform: "translateY(-50%)",
        maxWidth: 620,
      }}>
        <div style={{
          opacity: headlineOpacity,
          transform: `translateX(${headlineX}px)`,
        }}>
          <div style={{
            fontSize: 14,
            color: "#F5A623",
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 16,
          }}>
            IMMERSE YOURSELF
          </div>
          <div style={{
            fontSize: 58,
            fontWeight: "bold",
            color: "#ffffff",
            lineHeight: 1.15,
            textShadow: "0 2px 20px rgba(0,0,0,0.8)",
          }}>
            Rich Cultural<br />Heritage
          </div>
        </div>

        <div style={{
          opacity: subOpacity,
          marginTop: 24,
        }}>
          <div style={{
            width: 60,
            height: 3,
            background: "#0FA3B1",
            marginBottom: 20,
          }} />
          <div style={{
            fontSize: 20,
            color: "rgba(255,255,255,0.85)",
            lineHeight: 1.6,
            fontStyle: "italic",
          }}>
            Ancient traditions and vibrant local<br />communities await your discovery.
          </div>
        </div>

        <div style={{
          opacity: badgeOpacity,
          marginTop: 36,
          display: "flex",
          gap: 16,
        }}>
          {["500+ Destinations", "50+ Awards"].map((text) => (
            <div key={text} style={{
              background: "rgba(15,163,177,0.25)",
              border: "1px solid #0FA3B1",
              borderRadius: 30,
              padding: "8px 20px",
              color: "#ffffff",
              fontSize: 14,
              letterSpacing: 1,
            }}>
              {text}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
