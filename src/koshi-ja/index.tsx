// VSL "21日 腰ラク順番ケア" (coluna, JAPÃO). public mínimo = public-koshi. Narração: ~/funis/koshi/narracao.mjs → pipeline.mjs.
// Studio: npx remotion studio src/koshi-ja/index.tsx --public-dir=public-koshi --port 3070
import React from "react";
import { Composition, registerRoot } from "remotion";
import { KoshiJa, FL_DUR, FL_FPS, FL_DEFAULTS } from "./KoshiJa";

const Root: React.FC = () => (
  <Composition id="KoshiJa" component={KoshiJa} durationInFrames={FL_DUR} fps={FL_FPS} width={1080} height={1920} defaultProps={FL_DEFAULTS} />
);
registerRoot(Root);
