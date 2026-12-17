// 17/12 · GUIA REAL na VSL: a mesma mulher do app fazendo cada exercício (Seedance 2.0 mini i2v a partir das 26 fotos aprovadas,
// ~/funis/koshi/exer) e as telas REAIS do app novo (~/funis/koshi/app, capturadas a 3× em 390×844 com a área do topo do iPhone).
// Na tela do exercício a captura tem o lugar do vídeo vazado (PNG transparente): o vídeo da guia roda POR BAIXO, dentro do celular.
import React from "react";
import { Img, Loop, OffthreadVideo, interpolate, Easing, staticFile, useCurrentFrame } from "remotion";
import { FONTE, FUNDO, FUNDO_FRIO, Tela, Slot, Pop, Titulo, Celular, Rotulo } from "./tema";
import { Cabeca, Meio, Chip, Barra, ROXO, useAt, TK } from "./kit";
import { Tornozelo, Presente, CORAL } from "./desenhos";


type CP = { de: number };
const K = 1080 / 390; // css do app → px do canvas do celular

// ───────── cartão com o vídeo da guia (3:4) ─────────
export const ExCard: React.FC<{ nome: string; w?: number; rot?: string; rotCor?: string; d?: number }> = ({ nome, w = 860, rot, rotCor, d = 0 }) => {
  const f = useCurrentFrame();
  const z = 1.0 + 0.04 * Math.min(1, Math.max(0, f - d) / 150);
  return (
    <Pop d={d} from={0.9}>
      <div style={{ position: "relative", width: w, height: (w * 4) / 3, borderRadius: 56, overflow: "hidden", background: "#ddd", boxShadow: "0 50px 100px -30px rgba(31,42,38,.45), 0 10px 30px rgba(31,42,38,.18)" }}>
        <Loop durationInFrames={150}>
          <OffthreadVideo src={staticFile(`exer/${nome}.mp4`)} muted style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})` }} />
        </Loop>
        {rot && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "120px 40px 44px", background: "linear-gradient(0deg, rgba(10,14,12,.72), rgba(10,14,12,0))", display: "flex", justifyContent: "center" }}>
            <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 68, color: rotCor ?? "#fff", textAlign: "center", lineHeight: 1.25 }}>{rot}</div>
          </div>
        )}
      </div>
    </Pop>
  );
};

// ───────── tela REAL do app dentro do iPhone ─────────
type Toque = { f: number; x: number; y: number }; // frame local + coordenada css do app (já com a rolagem da página)
export const AppTela: React.FC<{ src: string; w?: number; video?: string; rola?: [number, number][]; toques?: Toque[] }> = ({ src, w = 620, video, rola = [], toques = [] }) => {
  const f = useCurrentFrame();
  let y = 0;
  if (rola.length) {
    const fs = rola.map((r) => r[0]), ys = rola.map((r) => r[1]);
    y = rola.length === 1 ? ys[0] : interpolate(f, fs, ys, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  }
  return (
    <Celular w={w} seco>
      <div style={{ position: "relative", width: 1080, height: 2341, background: video ? "#0F1513" : "#F7F4EF", overflow: "hidden" }}>
        {video && (
          <Loop durationInFrames={150}>
            <OffthreadVideo src={staticFile(`exer/${video}.mp4`)} muted style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 489.5 * K, objectFit: "cover" }} />
          </Loop>
        )}
        <Img src={staticFile(`app2/${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, transform: `translateY(${-y * K}px)` }} />
        {toques.map((t, i) => {
          const k = f - t.f;
          if (k < -14 || k > 18) return null;
          const chega = interpolate(k, [-14, 0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const aperta = k >= 0 ? interpolate(k, [0, 4, 10], [1, 0.82, 1], { extrapolateRight: "clamp" }) : 1;
          const onda = k >= 0 ? interpolate(k, [0, 16], [0, 1], { extrapolateRight: "clamp" }) : 0;
          const some = interpolate(k, [10, 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const cx = t.x * K, cy = (t.y - y) * K;
          return (
            <React.Fragment key={i}>
              {onda > 0 && <div style={{ position: "absolute", left: cx - 90 - 60 * onda, top: cy - 90 - 60 * onda, width: 180 + 120 * onda, height: 180 + 120 * onda, borderRadius: "50%", border: "6px solid rgba(255,255,255,.9)", opacity: (1 - onda) * some, boxShadow: "0 0 30px rgba(0,0,0,.25)" }} />}
              <div style={{ position: "absolute", left: cx - 70, top: cy - 70 + (1 - chega) * 120, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,.55)", border: "5px solid rgba(255,255,255,.95)", boxShadow: "0 10px 40px rgba(0,0,0,.35)", transform: `scale(${aperta})`, opacity: chega * some }} />
            </React.Fragment>
          );
        })}
      </div>
    </Celular>
  );
};

const Marca: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 18, fontFamily: FONTE.tit, fontWeight: 800, fontSize: size, color: "var(--tx)" }}>
    <span style={{ background: ROXO, color: "#fff", borderRadius: size * 0.3, padding: `${size * 0.12}px ${size * 0.32}px` }}>21日</span>腰ラク順番ケア
  </div>
);
const MENTA_T = "#6FD8BC";

// ───────── 4 · TESTE: a guia faz o前屈, o desenho marca onde a mão parou ─────────
export const Teste: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const z = [at("太ももの途中"), at("膝のあたり"), at("すねまで")];
  let acende = -1; z.forEach((d, i) => { if (f >= d) acende = i; });
  const mem = at("覚えておいてください");
  const rot = f >= mem ? "あとでもう一度" : acende >= 0 ? ["太ももの途中", "膝のあたり", "すねまで"][acende] : undefined;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="今の腰をチェック" top={150}><Slot itens={[[0, <Titulo size={88}>立てる方は、その場で</Titulo>], [at("痛みが出る手前で"), <Titulo size={88} cor={CORAL}>痛みの手前で止める</Titulo>], [z[0], <Titulo size={88}>手は、どこで止まった？</Titulo>], [mem, <Titulo size={88} cor={MENTA_T}>覚えておいてください</Titulo>]]} /></Cabeca>
      <Meio top={400}><ExCard nome="zenkutsu" w={840} rot={rot} rotCor={f >= mem ? MENTA_T : "#fff"} /></Meio>
    </Tela>
  );
};

export const Reteste: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const dia = at("毎日少しずつ重ねる");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="もう一度チェック" top={150}><Slot itens={[[0, <Titulo size={88}>手は、どこまで下りた？</Titulo>], [at("どちらも普通です"), <Titulo size={88}>変化があってもなくても、普通</Titulo>], [at("1回で全部が変わる"), <Titulo size={88}>1回で全部は変わらない</Titulo>], [dia, <Titulo size={88} cor={MENTA_T}>毎日少しずつ、体が覚える</Titulo>]]} /></Cabeca>
      {f < dia ? <Meio top={420}><ExCard nome="zenkutsu" w={840} /></Meio> : (
        <Meio top={440}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 128px)", gap: 16, marginTop: 300 }}>
            {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ width: 128, height: 128, borderRadius: 26, background: f >= dia + i * 3 ? ROXO : "var(--tr)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 44, color: "#fff" }}>{i + 1}</div>)}
          </div>
        </Meio>
      )}
    </Tela>
  );
};

// ───────── 7 · DEMONSTRAÇÃO: a guia faz junto ─────────
export const ExYotai: React.FC<CP> = () => (
  <Tela fundo={FUNDO}>
    <Cabeca rot="一緒に · しずめる" top={150}><Titulo size={88}>痛気持ちいい強さで</Titulo></Cabeca>
    <Meio top={400}><ExCard nome="yotai" w={860} /></Meio>
  </Tela>
);

export const TornozeloCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const g = at("やさしく円をかくように");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="次は、くるぶし" top={150}><Slot itens={[[0, <Titulo size={84}>外くるぶしとアキレス腱のあいだ</Titulo>], [at("ここがこんろんです"), <Titulo size={84} cor={CORAL}>ここが「崑崙」</Titulo>], [g, <Titulo size={84}>やさしく円をかくように</Titulo>], [at("反対の足も1分"), <Titulo size={84}>反対の足も、1分</Titulo>]]} /></Cabeca>
      {f < g ? <Meio top={680}><Tornozelo w={1040} gira={0} /></Meio> : <Meio top={400}><ExCard nome="konron" w={860} d={g} /></Meio>}
    </Tela>
  );
};

// ───────── 8 · 2 e 3 ─────────
export const ExHiza: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="2 · ゆるめる" top={150}><Slot itens={[[0, <Titulo size={88}>両膝を胸に、10秒</Titulo>], [at("すき間ができます"), <Titulo size={88} cor={MENTA_T}>腰のうしろに、すき間</Titulo>]]} /></Cabeca>
      <Meio top={400}><ExCard nome="hiza" w={860} /></Meio>
    </Tela>
  );
};

export const Ponte: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="2 · ゆるめる" top={150}><Slot itens={[[0, <Titulo size={88}>お尻を少し上げて、3秒</Titulo>], [at("これを10回"), <Titulo size={88}>10回</Titulo>]]} /></Cabeca>
      <Meio top={400}><ExCard nome="ponte" w={860} /></Meio>
    </Tela>
  );
};

export const Sustenta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const medo = at("不安が");
  const v = interpolate(f, [medo, medo + 50], [0.9, 0.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="3 · ささえる" top={150}><Slot itens={[[0, <Titulo size={88}>腰を守る、奥の筋肉</Titulo>], [at("1日数分"), <Titulo size={88}>1日数分、やさしく</Titulo>], [medo, <Titulo size={88} cor={MENTA_T}>「また痛くなるかも」が小さく</Titulo>]]} /></Cabeca>
      {f < medo
        ? <Meio top={400}><Slot itens={[[0, <ExCard nome="drawin" w={860} />], [at("1日数分"), <ExCard nome="birddog" w={860} />]]} /></Meio>
        : <Meio top={540}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, marginTop: 120 }}><Rotulo size={44}>不安</Rotulo><Barra v={v} w={880} h={60} leitura={false} cor={CORAL} /></div></Meio>}
    </Tela>
  );
};

// ───────── 10 · PRODUTO: o app de verdade, com toque ─────────
export const Produto: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const lista = at("毎日やることが"), dez = at("1日10分前後"), chk = at("最初に、今の状態チェック"), peso = at("前屈チェックを含めた"), ritmo = at("あなたに合うペース");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca top={120}><Pop d={0}><Marca size={72} /></Pop></Cabeca>
      <Meio top={270}>
        {f < chk
          ? <AppTela src="k-dia1" rola={[[lista, 0], [lista + 24, 540]]} toques={[{ f: dez + 10, x: 195, y: 1264 }]} />
          : <Slot itens={[
              [chk, <AppTela src="k-onb1" toques={[{ f: peso + 6, x: 195, y: 734 }]} />],
              [ritmo, <AppTela src="k-onb2" toques={[{ f: ritmo + 22, x: 195, y: 453 }]} />],
            ]} />}
      </Meio>
      <Meio top={1620}><Slot itens={[[at("スマホで開くだけ"), <Chip size={54} fundo={ROXO}>スマホで開くだけ</Chip>], [dez, <Chip size={54} fundo={ROXO}>1日10分 · 道具なし</Chip>], [ritmo, <Chip size={54} fundo={ROXO}>あなたに合うペース</Chip>]]} /></Meio>
    </Tela>
  );
};

export const Semanas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const w2 = at("2週目は"), w3 = at("3週目は"), dep = at("その後も続けられる");
  const f = useCurrentFrame();
  const s = f >= w3 ? 2 : f >= w2 ? 1 : 0;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca top={120}>
        <div style={{ display: "flex", gap: 16 }}>{["1週目 しずめる", "2週目 ゆるめる", "3週目 ささえる"].map((n, i) => <div key={i} style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 40, whiteSpace: "nowrap", padding: "12px 16px", borderRadius: 18, background: i === s ? ROXO : "transparent", border: `4px solid ${i <= s ? "var(--ac)" : "var(--tr)"}`, color: i === s ? "#fff" : i < s ? "var(--tx)" : "var(--tx2)" }}>{n}</div>)}</div>
      </Cabeca>
      <Meio top={270}>
        <Slot itens={[
          [0, <AppTela src="k-ses-yotai" video="yotai" />],
          [w2, <AppTela src="k-ses-hiza" video="hiza" />],
          [w3, <AppTela src="k-ses-ponte" video="ponte" />],
          [dep, <AppTela src="k-dia15" rola={[[dep, 0], [dep + 30, 1000]]} />],
        ]} />
      </Meio>
      <Meio top={1620}><Slot itens={[[at("写真と動画で"), <Chip size={54} fundo={ROXO}>写真と動画で、一つずつ</Chip>], [w2, <Chip size={54} fundo={ROXO}>すき間をつくる、やさしい動き</Chip>], [w3, <Chip size={54} fundo={ROXO}>腰を守る筋肉を目覚めさせる</Chip>], [dep, <Chip size={54} fundo={ROXO}>その後も続けられる形に</Chip>]]} /></Meio>
    </Tela>
  );
};

// ───────── 11 · BÔNUS: cada um com a guia fazendo ─────────
export const Bonus: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const b1 = at("ひとつめ"), b2 = at("ふたつめ"), b3 = at("みっつめ");
  const car = at("車", b2), coz = at("台所", b2), peso = at("重い荷物", b2);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="3つの特典" top={140}><Slot itens={[[0, <Presente w={300} abre={1} />], [b1, <Titulo size={76}>特典1 · 朝6分の起き上がりほぐし</Titulo>], [b2, <Titulo size={76}>特典2 · 座り方・持ち上げ方ガイド</Titulo>], [b3, <Titulo size={76}>特典3 · 首・肩ほぐし5分</Titulo>]]} /></Cabeca>
      <Meio top={440}>
        <Slot itens={[
          [b1, <ExCard nome="okiagaru" w={800} rot="起き上がる前に" />],
          [b2, <ExCard nome="suwaru" w={800} rot="デスク" />],
          [car, <ExCard nome="kuruma" w={800} rot="車" />],
          [coz, <ExCard nome="daidokoro" w={800} rot="台所" />],
          [peso, <ExCard nome="nimotsu" w={800} rot="重い荷物" />],
          [b3, <ExCard nome="katamawashi" w={800} rot="いすに座ったままで" />],
        ]} />
      </Meio>
    </Tela>
  );
};

// ───────── 17/12 tarde: fora os bonecos de palito ─────────
export const Reacao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const r = at("体の反応");
  const v = interpolate(f, [r, r + 40], [0.25, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="この順番を守ると" top={170}><TK t="同じ体操でも *反応が変わる*" d={0} size={92} /></Cabeca>
      <Meio top={420}><ExCard nome="ponte" w={720} /></Meio>
      <Meio top={1450} style={{ gap: 26 }}><Rotulo size={40}>体の反応</Rotulo><Barra v={v} w={900} h={44} leitura={false} /></Meio>
    </Tela>
  );
};

export const Tsubo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const m = at("手の甲の"), p = at("くるぶしの近くの"), lon = at("面白いのは");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="日本で昔から使われてきたツボ" top={150}><Slot itens={[[0, <Titulo size={84}>腰の不調のツボ</Titulo>], [m, <Titulo size={84}>手の甲「腰腿点」</Titulo>], [p, <Titulo size={84}>くるぶし「崑崙」</Titulo>], [lon, <Titulo size={84} cor={MENTA_T}>腰から離れた場所</Titulo>]]} /></Cabeca>
      {f < lon
        ? <Meio top={400}><Slot itens={[[0, <ExCard nome="yotai" w={860} />], [p, <ExCard nome="konron" w={860} />]]} /></Meio>
        : <Meio top={560}><div style={{ display: "flex", gap: 36 }}><ExCard nome="yotai" w={490} d={lon} rot="手の甲" /><ExCard nome="konron" w={490} d={lon + 6} rot="くるぶし" /></div></Meio>}
    </Tela>
  );
};

export const Solta: React.FC<CP> = () => (
  <Tela fundo={FUNDO}>
    <Cabeca rot="2 · ゆるめる" top={150}><Titulo size={88}>信号が落ち着いたら</Titulo></Cabeca>
    <Meio top={400}><ExCard nome="pelve" w={860} /></Meio>
  </Tela>
);

export const Meta2: React.FC<CP> = () => (
  <Tela fundo={FUNDO_FRIO}>
    <Cabeca rot="21日のゴール" top={170}><Titulo size={88}>靴下をこわがらずに</Titulo></Cabeca>
    <Meio top={420}><ExCard nome="kutsushita" w={860} /></Meio>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1640, textAlign: "center", fontFamily: FONTE.sans, fontWeight: 500, fontSize: 30, color: "var(--tx2)" }}>※目指すゴールです。効果には個人差があります。</div>
  </Tela>
);
