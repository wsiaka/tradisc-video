import React from "react";
import { Composition } from "remotion";
import { BrandIntro } from "./BrandIntro";
import { CulturalHeritage } from "./CulturalHeritage";
import { StatsCounter } from "./StatsCounter";
import { CallToAction } from "./CallToAction";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="01-brand-intro"
        component={BrandIntro}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="02-cultural-heritage"
        component={CulturalHeritage}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="03-stats-counter"
        component={StatsCounter}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="04-call-to-action"
        component={CallToAction}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

import { registerRoot } from "remotion";
registerRoot(RemotionRoot);
