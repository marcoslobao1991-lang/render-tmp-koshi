// CENAS da VSL "21日 腰ラク順番ケア" (coluna, Japão). Uma ideia por quadro, tudo entra NA palavra (at("frase") = frame local).
// Frases de at() = texto EXATO da narração (~/funis/koshi/vsl-ja.md). Desenhos em desenhos.tsx; produto = telas REAIS do app (public-koshi/app).
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Visto, Xis, Conta, useLin, useP, useSpr, Celular } from "./tema";
import { TK, Cabeca, Meio, Sub, Chip, Giga, Riscado, Barra, Rosca, Escada, Selo, Botao, ROXO, useAt } from "./kit";
import { Coluna, Curva, Deitado, Futon, Mao, Tornozelo, CorpoMapa, Casa, Portao, Relogio, Presente, Envelope, CORAL, MENTA } from "./desenhos";

const MARCA = "21日 腰ラク順番ケア";
const Nota: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 1610 }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center", fontFamily: FONTE.sans, fontWeight: 500, fontSize: 30, color: "var(--tx2)" }}>{children}</div>
);
const Fone: React.FC<{ src: string; w?: number; y?: number }> = ({ src, w = 640, y = 0 }) => (
  <Celular w={w} seco><Img src={staticFile(`app/${src}.png`)} style={{ width: 1080, display: "block", transform: `translateY(${-y}px)` }} /></Celular>
);
const Marca: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 18, fontFamily: FONTE.tit, fontWeight: 800, fontSize: size, color: "var(--tx)" }}>
    <span style={{ background: ROXO, color: "#fff", borderRadius: size * 0.3, padding: `${size * 0.12}px ${size * 0.32}px` }}>21日</span>腰ラク順番ケア
  </div>
);

// ───────── 1 · LEAD ─────────
export const Mri: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("本当の理由");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="腰のMRI" top={150}><TK t="その画像、*本当の理由* を写してる？" d={0} size={92} /></Cabeca>
      <Meio top={560}><Coluna w={560} gasto={0.8} marca={f >= q ? 1 : 0} /></Meio>
      {f >= q && <Pop d={q} style={{ position: "absolute", left: 700, top: 760 }}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 260, color: CORAL, lineHeight: 1 }}>?</div></Pop>}
    </Tela>
  );
};

export const Estudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const n = at("3,110人");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="2015年 · アメリカ神経放射線学会誌" top={160}><TK t="腰の痛みが *まったくない* 人" d={at("腰の痛みがまったくない")} size={96} /></Cabeca>
      <Meio top={560}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 34px)", gap: 10 }}>
          {Array.from({ length: 300 }, (_, i) => <PontoGrade key={i} i={i} d={n} />)}
        </div>
      </Meio>
      <Meio top={1240}><Giga size={200}><Conta d={n} dur={26} ate={3110} />人</Giga></Meio>
      <Nota>※Brinjikji W. et al. AJNR 2015;36:811-816（33研究・3,110人の画像）</Nota>
    </Tela>
  );
};
const PontoGrade: React.FC<{ i: number; d: number }> = ({ i, d }) => {
  const f = useCurrentFrame();
  const on = f >= d + Math.floor(i / 12);
  return <div style={{ width: 34, height: 34, borderRadius: "50%", background: on ? "var(--tx2)" : "var(--tr)" }} />;
};

export const Oitenta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const a = at("50歳の人の約8割");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="痛みがないのに" top={150}><TK t="椎間板の *変性* が写る人" d={0} size={96} /></Cabeca>
      <Meio top={500}>
        <Escada larg={170} alt={620} itens={[{ rot: "20歳", h: 0.37, d: a - 12 }, { rot: "30歳", h: 0.52, d: a - 8 }, { rot: "40歳", h: 0.68, d: a - 4 }, { rot: "50歳", h: 0.8, d: a, acento: true }]} />
      </Meio>
      <Meio top={1260}><Pop d={a}><Giga size={180}>約8割</Giga></Pop></Meio>
      <Nota>※同論文の年齢別推定値（20歳37%・30歳52%・40歳68%・50歳80%）</Nota>
    </Tela>
  );
};

export const Normal: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const eq = at("ごく普通に");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="つまり" top={150}><TK t="「すり減り」「ヘルニア」" d={0} size={96} /></Cabeca>
      <Meio top={360} style={{ flexDirection: "row", justifyContent: "center", gap: 50 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><Coluna w={440} gasto={0.8} marca={1} /><Chip size={52} fundo={CORAL}>痛い人</Chip></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><Coluna w={440} gasto={0.8} marca={1} /><Pop d={at("痛みのない人にも")}><Chip size={52}>痛くない人</Chip></Pop></div>
      </Meio>
      <Meio top={1380}><Pop d={eq}><Titulo size={150}>ごく普通</Titulo></Pop></Meio>
    </Tela>
  );
};

export const PorQue: React.FC<CP> = ({ de }) => (
  <Tela fundo={FUNDO_QUENTE}>
    <Meio top={560}><TK t="なぜ、*あなたの腰* だけ？" d={0} size={140} /></Meio>
  </Tela>
);

export const Ordem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const j = at("「順番」をお見せします");
  const k = at("実際に一緒にやってみます");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="この動画で" top={200}><Rotulo size={44}>今日からご自宅でできる</Rotulo></Cabeca>
      <Meio top={420}><Pop d={j}><Giga size={330} cor={"#6FD8BC"}>順番</Giga></Pop></Meio>
      <Meio top={1100}><Pop d={0}><div style={{ display: "flex", gap: 26 }}>{["1", "2", "3"].map((n) => <div key={n} style={{ width: 150, height: 150, borderRadius: 30, border: "5px solid var(--ac)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 90, color: "var(--tx)" }}>{n}</div>)}</div></Pop></Meio>
      <Meio top={1400}><Pop d={k}><Chip size={60} fundo={ROXO}>動画の途中で一緒にやります</Chip></Pop></Meio>
    </Tela>
  );
};

// ───────── 2 · EMPATIA ─────────
export const Manha: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO}>
      <Meio top={400}>
        <Slot itens={[
          [0, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Titulo size={96}>朝、まず腰に手</Titulo><Futon p={p} w={1000} /></div>],
          [at("靴下をはくのが"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Titulo size={96}>靴下が、こわい</Titulo><Curva p={0.55} w={980} zonas={0} /></div>],
          [at("車の乗り降りで"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 80, marginTop: 300 }}><Titulo size={96}>車の乗り降りで</Titulo><Giga size={180} cor={CORAL}>息を止める</Giga></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

export const Tentou: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const v = at("また戻ってくる");
  const desce = at("その日は少しラクになる");
  const fim = v + 30;
  const curva = interpolate(f, [desce, desce + 20, v, fim], [0.85, 0.45, 0.45, 0.88], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pts = Array.from({ length: 60 }, (_, i) => { const t = (i / 59) * Math.max(f, 1); const y = interpolate(t, [desce, desce + 20, v, fim], [0.85, 0.45, 0.45, 0.88], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); return `${60 + i * 14},${560 - y * 440}`; }).join(" ");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="やってきたこと" top={150} gap={30}>
        <div style={{ display: "flex", gap: 20 }}>
          <Pop d={0}><Chip size={56}>湿布</Chip></Pop>
          <Pop d={0}><Chip size={56}>痛み止め</Chip></Pop>
          <Pop d={0}><Chip size={56}>整骨院・整体</Chip></Pop>
        </div>
      </Cabeca>
      <Meio top={560}>
        <div style={{ position: "relative" }}>
          <Rotulo size={40} style={{ position: "absolute", left: 0, top: -50 }}>痛み</Rotulo>
          <svg width="960" height="600"><polyline points={pts} fill="none" stroke={CORAL} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /><line x1="40" y1="580" x2="940" y2="580" stroke="var(--tr)" strokeWidth="5" /></svg>
        </div>
      </Meio>
      <Meio top={1260}><Slot itens={[[desce, <Titulo size={90} cor={"#6FD8BC"}>その日はラク</Titulo>], [v, <Titulo size={90} cor={CORAL}>また戻ってくる</Titulo>]]} /></Meio>
      {curva > 2 && <div />}
    </Tela>
  );
};

export const NaoCulpa: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const r = at("努力が足りない");
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="まず知っておいてください" top={300} />
      <Meio top={620}><Titulo size={190}><Riscado d={r} h={16} cor={CORAL}>努力不足</Riscado></Titulo></Meio>
      <Meio top={960}><Pop d={r + 4}><Sub size={90}>ではありません</Sub></Pop></Meio>
    </Tela>
  );
};

// ───────── 3 · QUEM FALA ─────────
export const Guia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="この動画の内容" top={170}><Pop d={at("私はお医者さんではありません")}><Chip size={56}>医師ではありません</Chip></Pop></Cabeca>
      <Meio top={560}>
        <Slot itens={[
          [at("公開されている研究"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Giga size={150}>公開研究</Giga><Sub>だれでも読める論文</Sub></div>],
          [at("ツボの知恵"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><Mao w={520} /><Giga size={130}>ツボの知恵</Giga></div>],
          [at("続けやすい順番"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Giga size={130} cor={"#6FD8BC"}>続けやすい<br />順番</Giga><Marca size={70} /></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// ───────── 4 · TESTE ─────────
export const Teste: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const desce = at("手をゆっくり下ろしていきます");
  const p = interpolate(f, [desce, desce + 70], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z = [at("太ももの途中"), at("膝のあたり"), at("すねまで")];
  let acende = -1; z.forEach((d, i) => { if (f >= d) acende = i; });
  const mem = at("覚えておいてください");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="今の腰をチェック" top={150}><Slot itens={[[0, <Titulo size={88}>立てる方は、その場で</Titulo>], [at("痛みが出る手前で"), <Titulo size={88} cor={CORAL}>痛みの手前で止める</Titulo>], [mem, <Titulo size={88} cor={"#6FD8BC"}>どこで止まった？</Titulo>]]} /></Cabeca>
      <Meio top={400}><Curva p={acende >= 0 ? 0.5 + acende * 0.17 : p} w={820} acende={acende} /></Meio>
    </Tela>
  );
};

// ───────── 5 · MECANISMO: A CASA ─────────
export const CasaCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const fogo = useP(at("火がくすぶっています"), 16) * 0.7;
  const mov = useSpr(at("家具が倒れています"), { damping: 12, stiffness: 120, mass: 0.8 });
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="腰の痛みを、家にたとえると" top={150} />
      <Meio top={330}><Casa w={980} fogo={fogo} moveis={mov} rotulos={["痛みの信号", "固まった筋肉"]} /></Meio>
    </Tela>
  );
};

export const Agua: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ag = at("痛み止めや湿布は");
  const st = at("いきなり強いストレッチ");
  const fogo = f < ag ? 0.7 : f < st ? interpolate(f - ag, [0, 30], [0.7, 0.32], { extrapolateRight: "clamp" }) : interpolate(f - st, [20, 40], [0.32, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO}>
      <Cabeca top={150}><Slot itens={[[0, <Titulo size={88}>多くの方がやってきたこと</Titulo>], [ag, <Titulo size={88}>痛み止め・湿布 ＝ 水</Titulo>], [at("消えてはいません"), <Titulo size={88} cor={CORAL}>小さくなるが、消えない</Titulo>], [st, <Titulo size={88}>いきなりストレッチ・筋トレ</Titulo>], [at("かえって痛みが強く"), <Titulo size={88} cor={CORAL}>かえって強く</Titulo>]]} /></Cabeca>
      <Meio top={380}><Casa w={980} fogo={fogo} moveis={f >= st ? interpolate(f - st, [10, 40], [1, 0.75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1} agua={f >= ag && f < st ? 1 : 0} /></Meio>
    </Tela>
  );
};

export const Inverso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={480}><Titulo size={100}>どれも、間違いではない</Titulo></Meio>
      <Meio top={760}><Pop d={at("順番が逆なのです")}><Giga size={200} cor={CORAL}>順番が逆</Giga></Pop></Meio>
    </Tela>
  );
};

export const Tres: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const d1 = at("1つめ、しずめる"), d2 = at("2つめ、ゆるめる"), d3 = at("3つめ、ささえる");
  const fogo = f < d1 ? 0.7 : interpolate(f - d1, [0, 30], [0.7, 0], { extrapolateRight: "clamp" });
  const mov = f < d2 ? 1 : interpolate(f - d2, [0, 24], [1, 0], { extrapolateRight: "clamp" });
  const passo = f >= d3 ? 2 : f >= d2 ? 1 : f >= d1 ? 0 : -1;
  const NOMES = [["しずめる", "痛みの信号を落ち着かせる"], ["ゆるめる", "固まったところにすき間"], ["ささえる", "腰を守る筋肉を目覚めさせる"]];
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="正しい順番" top={150}>
        <div style={{ display: "flex", gap: 18 }}>{NOMES.map((n, i) => <div key={i} style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 46, whiteSpace: "nowrap", padding: "12px 18px", borderRadius: 20, background: i === passo ? ROXO : "transparent", border: `4px solid ${i <= passo ? "var(--ac)" : "var(--tr)"}`, color: i <= passo ? "var(--tx)" : "var(--tx2)" }}>{i + 1} {n[0]}</div>)}</div>
      </Cabeca>
      <Meio top={420}><Casa w={940} fogo={fogo} moveis={mov} reforco={passo === 2 ? 1 : 0} /></Meio>
      <Meio top={1300}>{passo >= 0 && <Slot itens={[[d1, <Sub size={62}>{NOMES[0][1]}</Sub>], [d2, <Sub size={62}>{NOMES[1][1]}</Sub>], [d3, <Sub size={62}>{NOMES[2][1]}</Sub>]]} />}</Meio>
    </Tela>
  );
};

export const Reacao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const v = interpolate(f, [at("体の反応"), at("体の反応") + 40], [0.25, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="この順番を守ると" top={170}><TK t="同じ体操でも *反応が変わる*" d={0} size={92} /></Cabeca>
      <Meio top={540}><Deitado modo="ponte" p={0.8} w={1000} /></Meio>
      <Meio top={1080} style={{ gap: 26 }}><Rotulo size={40}>体の反応</Rotulo><Barra v={v} w={900} h={44} leitura={false} /></Meio>
    </Tela>
  );
};

// ───────── 6 · CIÊNCIA ─────────
export const PortaoCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const corre = at("痛みの信号よりも速く");
  const fecha = useP(at("「門」を閉じる"), 14);
  const toque = interpolate(f, [corre, corre + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dor = interpolate(f, [corre, corre + 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * (fecha > 0.9 ? 1 : 1);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="1965年 · ゲートコントロール理論" top={150}><Slot itens={[[0, <Titulo size={88}>痛みは、どう落ち着く？</Titulo>], [at("「押す」「さする」"), <Titulo size={88}>押す・さする刺激</Titulo>], [at("思わず手でさする"), <Titulo size={88} cor={"#6FD8BC"}>だから、思わずさする</Titulo>]]} /></Cabeca>
      <Meio top={500}><Portao w={980} dor={Math.min(dor, fecha > 0.5 ? 0.86 : 1)} toque={toque} fecha={fecha} /></Meio>
      <Nota top={1330}>※Melzack R, Wall PD. Science 1965;150:971-979</Nota>
    </Tela>
  );
};

export const Tsubo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const m = at("手の甲の");
  const p = at("くるぶしの近くの");
  const set = useP(at("離れたところから"), 14);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="日本で昔から使われてきたツボ" top={150}><Slot itens={[[0, <Titulo size={84}>腰の不調のツボ</Titulo>], [m, <Titulo size={84}>手の甲「腰腿点」</Titulo>], [p, <Titulo size={84}>くるぶし「崑崙」</Titulo>], [at("面白いのは"), <Titulo size={84} cor={"#6FD8BC"}>腰から離れた場所</Titulo>]]} /></Cabeca>
      <Meio top={420}><CorpoMapa w={560} lombar={1} mao={useP(m, 8)} pe={useP(p, 8)} setas={set} /></Meio>
    </Tela>
  );
};

export const Bmj: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const r = at("ツボ押しのグループのほうが");
  const b1 = interpolate(f, [r, r + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="2006年 · 英国医学誌BMJ" top={150}><TK t="慢性腰痛の方 *129人*" d={at("慢性腰痛の方")} size={96} /></Cabeca>
      <Meio top={480} style={{ gap: 40 }}>
        <Pop d={at("ツボ押しと一般的な理学療法")}><div style={{ display: "flex", gap: 30 }}><Chip size={58} fundo={ROXO}>ツボ押し</Chip><Chip size={58}>一般的な理学療法</Chip></div></Pop>
      </Meio>
      <Meio top={720} style={{ gap: 46 }}>
        <Rotulo size={40}>日常生活の動きにくさの改善</Rotulo>
        <div style={{ width: 900, display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><span style={{ width: 230, fontFamily: FONTE.sans, fontWeight: 700, fontSize: 46, color: "var(--tx)" }}>ツボ押し</span><Barra v={0.85 * b1} w={640} h={54} leitura={false} /></div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><span style={{ width: 230, fontFamily: FONTE.sans, fontWeight: 700, fontSize: 46, color: "var(--tx2)" }}>理学療法</span><Barra v={0.42 * b1} w={640} h={54} leitura={false} cor={"#9AA6AB"} /></div>
        </div>
      </Meio>
      <Meio top={1180}><Pop d={at("6か月後も")}><Chip size={64} fundo={ROXO}>6か月後も差が続いた</Chip></Pop></Meio>
      <Nota top={1390}>※Hsieh LL et al. BMJ 2006;332:696-700（台湾・整形外科クリニック）。グラフは模式図。効果には個人差があります。</Nota>
    </Tela>
  );
};

// ───────── 7 · DEMONSTRAÇÃO ─────────
const Ciclo: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  if (f < d) return null;
  const s = (f - d) / 30;
  const fase = Math.floor(s / 5) % 2 === 0;
  const k = (s % 5) / 5;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <Rosca v={k} size={220} grossura={26} cor={fase ? CORAL : "#6FD8BC"}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 84, color: "var(--tx)" }}>{5 - Math.floor(s % 5)}</div></Rosca>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 96, color: fase ? CORAL : "#6FD8BC" }}>{fase ? "押す" : "ゆるめる"}</div>
    </div>
  );
};
export const MaoCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const aqui = at("ここがようたいてんです");
  const ps = at("反対の手の親指で");
  const aperta = f >= ps ? 0.5 + 0.5 * Math.sin(f / 8) : 0;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="一緒に · しずめる" top={140}><Slot itens={[[0, <Titulo size={84}>手の甲を見てください</Titulo>], [aqui, <Titulo size={84} cor={CORAL}>ここが「腰腿点」</Titulo>], [ps, <Titulo size={84}>痛気持ちいい強さで</Titulo>], [at("反対の手も同じように"), <Titulo size={84}>反対の手も、1分</Titulo>]]} /></Cabeca>
      <Meio top={290}><Mao w={840} pontos={f >= at("少しくぼむところ")} aperta={aperta} /></Meio>
      <Meio top={1390}><Ciclo d={at("息を吐きながら5秒押して")} /></Meio>
    </Tela>
  );
};

export const TornozeloCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const g = at("やさしく円をかくように");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="次は、くるぶし" top={150}><Slot itens={[[0, <Titulo size={84}>外くるぶしとアキレス腱のあいだ</Titulo>], [at("ここがこんろんです"), <Titulo size={84} cor={CORAL}>ここが「崑崙」</Titulo>], [g, <Titulo size={84}>やさしく円をかくように</Titulo>], [at("反対の足も1分"), <Titulo size={84}>反対の足も、1分</Titulo>]]} /></Cabeca>
      <Meio top={680}><Tornozelo w={1040} gira={f >= g ? ((f - g) % 40) / 40 : 0} /></Meio>
    </Tela>
  );
};

export const Reteste: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const d = at("さっきのチェックを");
  const p = interpolate(f, [d, d + 60], [0, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dia = at("毎日少しずつ重ねる");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="もう一度チェック" top={150}><Slot itens={[[0, <Titulo size={88}>手は、どこまで下りた？</Titulo>], [at("どちらも普通です"), <Titulo size={88}>変化があってもなくても、普通</Titulo>], [at("1回で全部が変わる"), <Titulo size={88}>1回で全部は変わらない</Titulo>], [dia, <Titulo size={88} cor={"#6FD8BC"}>毎日少しずつ、体が覚える</Titulo>]]} /></Cabeca>
      <Meio top={440}>
        {f < dia ? <Curva p={p} w={780} zonas={1} /> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 128px)", gap: 16, marginTop: 300 }}>
            {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ width: 128, height: 128, borderRadius: 26, background: f >= dia + i * 3 ? ROXO : "var(--tr)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 44, color: "#fff" }}>{i + 1}</div>)}
          </div>
        )}
      </Meio>
    </Tela>
  );
};

// ───────── 8 · PASSOS 2 E 3 ─────────
export const Solta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const a = at("仰向けに寝て");
  const b = at("お尻を少しだけ持ち上げて");
  const ciclo = (d: number, per: number) => 0.5 - 0.5 * Math.cos(((f - d) / per) * Math.PI * 2);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="2 · ゆるめる" top={150}><Slot itens={[[0, <Titulo size={88}>信号が落ち着いたら</Titulo>], [a, <Titulo size={88}>両膝を胸に、10秒</Titulo>], [at("すき間ができます"), <Titulo size={88} cor={"#6FD8BC"}>腰のうしろに、すき間</Titulo>], [b, <Titulo size={88}>お尻を少し上げて、3秒</Titulo>], [at("これを10回"), <Titulo size={88}>10回</Titulo>]]} /></Cabeca>
      <Meio top={620}>{f < b ? <Deitado modo="abraco" p={f >= a ? Math.min(1, (f - a) / 25) : 0} w={980} /> : <Deitado modo="ponte" p={ciclo(b, 50)} w={980} />}</Meio>
    </Tela>
  );
};

export const Quando: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const a = at("信号が落ち着く前にやると");
  const b = at("落ち着いたあとにやると");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="違うのは" top={170}><Titulo size={120}>いつやるか</Titulo></Cabeca>
      <Meio top={560} style={{ gap: 90 }}>
        <Pop d={a}><div style={{ display: "flex", alignItems: "center", gap: 36 }}><Xis d={a + 4} size={130} /><div style={{ display: "flex", flexDirection: "column", gap: 10 }}><Rotulo size={40}>信号が落ち着く前</Rotulo><Titulo size={92} align="left" cor={CORAL}>体が身構える</Titulo></div></div></Pop>
        <Pop d={b}><div style={{ display: "flex", alignItems: "center", gap: 36 }}><Visto d={b + 4} size={130} /><div style={{ display: "flex", flexDirection: "column", gap: 10 }}><Rotulo size={40}>落ち着いたあと</Rotulo><Titulo size={92} align="left" cor={"#2B7A68"}>すっと入る</Titulo></div></div></Pop>
      </Meio>
    </Tela>
  );
};

export const Sustenta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const m = useP(at("お腹とお尻の奥の筋肉"), 16);
  const medo = at("不安が");
  const v = interpolate(f, [medo, medo + 50], [0.9, 0.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="3 · ささえる" top={150}><Slot itens={[[0, <Titulo size={88}>腰を守る、奥の筋肉</Titulo>], [at("1日数分"), <Titulo size={88}>1日数分、やさしく</Titulo>], [medo, <Titulo size={88} cor={"#6FD8BC"}>「また痛くなるかも」が小さく</Titulo>]]} /></Cabeca>
      <Meio top={420}>
        {f < medo ? (
          <svg width="520" height="900" viewBox="0 0 300 520"><circle cx="150" cy="60" r="38" fill="none" stroke="var(--tx)" strokeWidth="7" /><path d="M150 98 L150 300 M150 130 L80 250 M150 130 L220 250 M150 300 L110 510 M150 300 L190 510" fill="none" stroke="var(--tx)" strokeWidth="7" strokeLinecap="round" /><ellipse cx="150" cy="250" rx={60 * m} ry={70 * m} fill="#6FD8BC" opacity={0.45} /><ellipse cx="150" cy="310" rx={70 * m} ry={34 * m} fill="#6FD8BC" opacity={0.35} /></svg>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, marginTop: 120 }}><Rotulo size={44}>不安</Rotulo><Barra v={v} w={880} h={60} leitura={false} cor={CORAL} /></div>
        )}
      </Meio>
      {f >= medo && <Nota top={1300}>※目指す目安です。効果には個人差があります。</Nota>}
    </Tela>
  );
};

// ───────── 9 · POR QUE NINGUÉM ─────────
export const Clinica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const r = at("限られた時間で");
  const c = at("ご自宅で毎日");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="どうして誰も教えてくれなかった？" top={150} />
      <Meio top={360}>
        <Slot itens={[
          [r, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Relogio w={480} p={useLin(r, 30) * 0.12} /><Titulo size={92}>限られた診察時間</Titulo></div>],
          [c, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Giga size={200}>自宅で毎日</Giga><Titulo size={92} cor={CORAL}>何を、どの順番で？</Titulo></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

export const Semana: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const t = at("毎日使っています");
  const m = at("毎日の数分を");
  const D = ["月", "火", "水", "木", "金", "土", "日"];
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="週に一度の施術" top={170}><Slot itens={[[0, <Titulo size={88}>施術は、週に1回</Titulo>], [t, <Titulo size={88}>腰は、毎日使っている</Titulo>], [m, <Titulo size={88} cor={"#2B7A68"}>毎日の数分を、正しい順番で</Titulo>]]} /></Cabeca>
      <Meio top={720}>
        <div style={{ display: "flex", gap: 14 }}>
          {D.map((d, i) => { const on = i === 2 || f >= t + i * 3; const ok = f >= m + i * 3; return <div key={i} style={{ width: 128, height: 220, borderRadius: 26, background: ok ? ROXO : on ? (i === 2 ? "#9AA6AB" : "rgba(255,122,89,.85)") : "rgba(20,17,31,.08)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: FONTE.tit, fontWeight: 800, fontSize: 56, color: "#fff" }}>{d}<span style={{ fontSize: 30 }}>{ok ? "数分" : i === 2 ? "施術" : on ? "使う" : ""}</span></div>; })}
        </div>
      </Meio>
    </Tela>
  );
};

// ───────── 10 · O PRODUTO (telas reais) ─────────
export const Produto: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca top={130}><Pop d={0}><Marca size={76} /></Pop></Cabeca>
      <Meio top={300}>
        <Slot itens={[
          [0, <Fone src="dia1-topo" w={600} />],
          [at("1日10分前後"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Fone src="dia1-yotai" w={560} /></div>],
          [at("最初に、今の状態チェック"), <Fone src="onb2" w={600} />],
        ]} />
      </Meio>
      <Meio top={1470}><Slot itens={[[at("スマホで開くだけ"), <Chip size={56} fundo={ROXO}>スマホで開くだけ</Chip>], [at("道具はいりません"), <Chip size={56} fundo={ROXO}>1日10分 · 道具なし</Chip>], [at("あなたに合うペース"), <Chip size={56} fundo={ROXO}>あなたに合うペース</Chip>]]} /></Meio>
    </Tela>
  );
};

export const Semanas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const w1 = 0, w2 = at("2週目は"), w3 = at("3週目は");
  const f = useCurrentFrame();
  const s = f >= w3 ? 2 : f >= w2 ? 1 : 0;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca top={130}>
        <div style={{ display: "flex", gap: 16 }}>{["1週目 しずめる", "2週目 ゆるめる", "3週目 ささえる"].map((n, i) => <div key={i} style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 40, whiteSpace: "nowrap", padding: "12px 16px", borderRadius: 18, background: i === s ? ROXO : "transparent", border: `4px solid ${i <= s ? "var(--ac)" : "var(--tr)"}`, color: i <= s ? "var(--tx)" : "var(--tx2)" }}>{n}</div>)}</div>
      </Cabeca>
      <Meio top={320}><Slot itens={[[w1, <Fone src="dia1-konron" w={600} />], [w2, <Fone src="dia8-abraco" w={600} />], [w3, <Fone src="dia15-ponte" w={600} />]]} /></Meio>
    </Tela>
  );
};

export const Meta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const a = at("腰に手を当てずに起き上がれる");
  const b = at("靴下をこわがらずに");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="21日のゴール" top={170} />
      <Meio top={380}>
        <Slot itens={[
          [0, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Futon w={1000} p={interpolate(f - a, [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} mao={false} /><Titulo size={88}>手を当てずに起き上がる</Titulo></div>],
          [b, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Curva p={0.55} w={900} zonas={0} /><Titulo size={88}>靴下をこわがらずに</Titulo></div>],
        ]} />
      </Meio>
      <Nota top={1640}>※目指すゴールです。効果には個人差があります。</Nota>
    </Tela>
  );
};

// ───────── 11 · BÔNUS ─────────
export const Bonus: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const b1 = at("ひとつめ"), b2 = at("ふたつめ"), b3 = at("みっつめ");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="3つの特典" top={140}><Slot itens={[[0, <Presente w={300} abre={1} />], [b1, <Titulo size={80}>特典1 · 朝6分の起き上がりほぐし</Titulo>], [b2, <Titulo size={80}>特典2 · 座り方・持ち上げ方ガイド</Titulo>], [b3, <Titulo size={80}>特典3 · 首・肩ほぐし5分</Titulo>]]} /></Cabeca>
      <Meio top={520}><Slot itens={[[b1, <Fone src="bonus-asa" w={560} />], [b2, <Fone src="bonus-vida" w={560} />], [b3, <Fone src="bonus-kubi" w={560} />]]} /></Meio>
    </Tela>
  );
};

// ───────── 12 · PREÇO ─────────
export const Custo: React.FC<CP> = ({ de }) => {
  const f = useCurrentFrame();
  const n = Math.min(12, Math.floor(f / 6));
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="整体・接骨院に通うと" top={170}><Titulo size={88}>1回ごとに、費用と時間</Titulo></Cabeca>
      <Meio top={520}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 200px)", gap: 24 }}>
          {Array.from({ length: n }, (_, i) => <Pop key={i} d={i * 6}><div style={{ width: 200, height: 150, borderRadius: 24, border: "4px solid var(--tr)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 40, color: CORAL }}>{i + 1}回目<span style={{ fontSize: 30, color: "var(--tx2)" }}>¥ · 時間</span></div></Pop>)}
        </div>
      </Meio>
      <Meio top={1300}><Sub size={64}>通うほど、積み重なる</Sub></Meio>
    </Tela>
  );
};

export const Preco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const p = at("9,800円");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca top={170}><Marca size={70} /></Cabeca>
      <Meio top={480}><Pop d={p}><Giga size={250}>9,800<span style={{ fontSize: 120 }}>円</span></Giga></Pop></Meio>
      <Meio top={830}><Pop d={p + 6}><Rotulo size={44}>税込</Rotulo></Pop></Meio>
      <Meio top={960} style={{ gap: 26 }}>
        <Slot itens={[[at("一度のお支払いで"), <Chip size={64} fundo={ROXO}>一度のお支払い · 月額なし</Chip>], [at("3つの特典も含めて"), <Chip size={64} fundo={ROXO}>特典3つ込み</Chip>], [at("ずっと見られます"), <Chip size={64} fundo={ROXO}>期間後もずっと見られる</Chip>]]} />
      </Meio>
    </Tela>
  );
};

// ───────── 13 · GARANTIA + SEGURANÇA ─────────
export const Garantia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const m = at("メール1通で");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={240}><Slot itens={[[0, <Selo n={30} rot="日間 返金保証" size={680} cor={"#6FD8BC"} />], [m, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Envelope w={420} /><Titulo size={100}>メール1通</Titulo></div>]]} /></Meio>
      <Meio top={1080}><Slot itens={[[at("21日間、順番どおりに"), <Sub size={66}>21日間、順番どおりに試して</Sub>], [at("理由は聞きません"), <Sub size={66}>理由は聞きません</Sub>], [at("代金を全額お返しします"), <Titulo size={96} cor={"#6FD8BC"}>全額お返しします</Titulo>]]} /></Meio>
    </Tela>
  );
};

export const Alerta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="おすすめしない方" top={160}><Titulo size={92}>先に医療機関へ</Titulo></Cabeca>
      <Meio top={560}>
        <Slot itens={[
          [0, <svg width="420" height="378" viewBox="0 0 200 180"><path d="M100 14 L190 166 L10 166Z" fill="none" stroke={CORAL} strokeWidth="12" strokeLinejoin="round" /><line x1="100" y1="70" x2="100" y2="116" stroke={CORAL} strokeWidth="12" strokeLinecap="round" /><circle cx="100" cy="142" r="8" fill={CORAL} /></svg>],
          [at("足のしびれ"), <AlertaItem t="足のしびれ・力が入りにくい" s="どんどん強くなっている" />],
          [at("お尻のまわりの感覚"), <AlertaItem t="お尻まわりの感覚の異常" s="尿や便が出にくい" />],
          [at("熱がある"), <AlertaItem t="発熱・転倒やけがのあと" s="急に痩せてきた" />],
        ]} />
      </Meio>
    </Tela>
  );
};
const AlertaItem: React.FC<{ t: string; s: string }> = ({ t, s }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36, width: 960 }}>
    <svg width="200" height="180" viewBox="0 0 200 180"><path d="M100 14 L190 166 L10 166Z" fill="none" stroke={CORAL} strokeWidth="14" strokeLinejoin="round" /><line x1="100" y1="70" x2="100" y2="116" stroke={CORAL} strokeWidth="14" strokeLinecap="round" /><circle cx="100" cy="142" r="9" fill={CORAL} /></svg>
    <Titulo size={84}>{t}</Titulo>
    <Sub size={60}>{s}</Sub>
  </div>
);

export const ParaQuem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="こんな方に" top={170} />
      <Meio top={520} style={{ gap: 70 }}>
        <Pop d={at("様子を見ましょう")}><Balao>「様子を見ましょう」と言われた</Balao></Pop>
        <Pop d={at("何年もくり返している")}><Balao>何年もくり返している</Balao></Pop>
      </Meio>
      <Meio top={1180}><Pop d={at("ぜひ試して")}><Titulo size={100} cor={"#6FD8BC"}>ぜひ試してください</Titulo></Pop></Meio>
    </Tela>
  );
};
const Balao: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ maxWidth: 940, background: "#15171C", border: "1.5px solid var(--tr)", borderRadius: 40, padding: "40px 52px", fontFamily: FONTE.sans, fontWeight: 700, fontSize: 68, color: "#fff", textAlign: "center" }}>{children}</div>
);

// ───────── 14 · CHAMADA ─────────
export const Cta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const e = at("数分でメールが届きます");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={420}><Slot itens={[[0, <Botao w={940} />], [e, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Envelope w={400} /><Titulo size={96}>数分でメールが届く</Titulo></div>], [at("1日目を始められます"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Fone src="dia1-topo" w={600} /></div>]]} /></Meio>
    </Tela>
  );
};

export const Fim: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Meio top={300}><Slot itens={[[0, <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><Mao w={820} /><Titulo size={84}>最初の1分は、もう始まっている</Titulo></div>], [at("続きは、ボタンの先で"), <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 90, marginTop: 220 }}><Marca size={90} /><Botao w={940} /></div>]]} /></Meio>
    </Tela>
  );
};

// ───────── B-ROLL REAL (Seedance 480p, public-koshi/broll) em tela cheia, ≤ ~5 s por troca ─────────
// vídeo cobre a tela com avanço lento; título curto em cima (a frase-imagem), escurecido só no topo pra ler.
import { Loop, OffthreadVideo } from "remotion";
const BRv: React.FC<{ nome: string; tit?: string; cor?: string; d?: number; extra?: React.ReactNode }> = ({ nome, tit, cor, d = 0, extra }) => {
  const f = useCurrentFrame();
  const z = 1.04 + 0.06 * Math.min(1, f / 180);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
      <Loop durationInFrames={148}>
        <OffthreadVideo src={staticFile(`broll/${nome}.mp4`)} muted style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})` }} />
      </Loop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 520, background: "linear-gradient(180deg, rgba(0,0,0,.62), rgba(0,0,0,0))" }} />
      {tit && <div style={{ position: "absolute", left: 50, right: 50, top: 170 }}><Pop d={d}><Titulo size={96} cor={cor ?? "#fff"} style={{ textShadow: "0 6px 30px rgba(0,0,0,.6)" }}>{tit}</Titulo></Pop></div>}
      {extra}
    </div>
  );
};
export const BrMri: React.FC<CP> = ({ de }) => { const at = useAt(de); const q = at("本当の理由"); return <BRv nome="mri" tit="その画像、本当の理由？" extra={<Pop d={q} style={{ position: "absolute", right: 110, top: 760 }}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 300, color: CORAL, lineHeight: 1, textShadow: "0 10px 40px rgba(0,0,0,.6)" }}>?</div></Pop>} />; };
export const BrFuton: React.FC<CP> = () => <BRv nome="futon" tit="朝、まず腰に手" />;
export const BrMeia: React.FC<CP> = () => <BRv nome="meia" tit="靴下が、こわい" />;
export const BrCarro: React.FC<CP> = ({ de }) => { const at = useAt(de); return <BRv nome="carro" tit="車の乗り降りで" extra={<div style={{ position: "absolute", left: 0, right: 0, top: 1180, display: "flex", justifyContent: "center" }}><Pop d={at("思わず息を止める")}><Giga size={170} cor={CORAL} style={{ textShadow: "0 8px 40px rgba(0,0,0,.7)" }}>息を止める</Giga></Pop></div>} />; };
export const BrShippu: React.FC<CP> = () => <BRv nome="shippu" tit="湿布を貼って" />;
export const BrRemedio: React.FC<CP> = () => <BRv nome="remedio" tit="痛み止めを飲んで" />;
export const BrSeitai: React.FC<CP> = () => <BRv nome="seitai" tit="整骨院・整体にも" />;
export const BrAlonga: React.FC<CP> = () => <BRv nome="alonga" tit="いきなり強いストレッチ" cor={CORAL} />;
export const BrTsubo: React.FC<CP> = () => <BRv nome="tsubo" tit="痛気持ちいい強さで" />;
export const BrJoelho: React.FC<CP> = () => <BRv nome="joelho" tit="両膝を胸に、10秒" />;
export const BrManha: React.FC<CP> = () => <BRv nome="manha" tit="手を当てずに起き上がる" cor={"#6FD8BC"} />;
export const BrClinica: React.FC<CP> = () => <BRv nome="clinica" tit="1回ごとに、費用と時間" />;

// cenas desenhadas que voltam depois do b-roll
export const AguaFim: React.FC<CP> = () => {
  const f = useCurrentFrame();
  const fogo = interpolate(f, [0, 30], [0.5, 1.05], { extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO}>
      <Cabeca top={150}><Titulo size={110} cor={CORAL}>かえって強く</Titulo></Cabeca>
      <Meio top={420}><Casa w={980} fogo={fogo} moveis={0.75} rotulos={["痛みの信号"]} /></Meio>
    </Tela>
  );
};
export const Ciclo5: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="一緒に · しずめる" top={140}><Slot itens={[[0, <Titulo size={88}>5秒押して、5秒ゆるめる</Titulo>], [at("反対の手も同じように"), <Titulo size={88}>反対の手も、1分</Titulo>]]} /></Cabeca>
      <Meio top={330}><Mao w={760} aperta={0.5 + 0.5 * Math.sin(f / 8)} /></Meio>
      <Meio top={1250}><Ciclo d={0} /></Meio>
    </Tela>
  );
};
export const Ponte: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ciclo = 0.5 - 0.5 * Math.cos((f / 50) * Math.PI * 2);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="2 · ゆるめる" top={150}><Slot itens={[[0, <Titulo size={88}>お尻を少し上げて、3秒</Titulo>], [at("これを10回"), <Titulo size={88}>10回</Titulo>]]} /></Cabeca>
      <Meio top={620}><Deitado modo="ponte" p={ciclo} w={1000} /></Meio>
    </Tela>
  );
};
export const Meta2: React.FC<CP> = () => {
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="21日のゴール" top={170} />
      <Meio top={380}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><Curva p={0.55} w={900} zonas={0} /><Titulo size={88}>靴下をこわがらずに</Titulo></div></Meio>
      <Nota top={1640}>※目指すゴールです。効果には個人差があります。</Nota>
    </Tela>
  );
};
export const CustoGrade: React.FC<CP> = (p) => <Custo {...p} />;
