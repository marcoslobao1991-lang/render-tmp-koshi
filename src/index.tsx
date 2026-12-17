import React from "react";
import { Composition, registerRoot } from "remotion";
import { KoshiJa, FL_DUR, FL_FPS, FL_DEFAULTS } from "./koshi-ja/KoshiJa";

const Root: React.FC = () => (
  <Composition id="KoshiJa" component={KoshiJa} durationInFrames={FL_DUR} fps={FL_FPS} width={1080} height={1920} defaultProps={FL_DEFAULTS} />
);
registerRoot(Root);
