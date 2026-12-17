// DESENHOS da VSL "21日 腰ラク順番ケア" (coluna, JA). Traço único, grosso, cor da tela (var(--tx)); acento menta (var(--ac)); dor = coral.
// Cada desenho recebe o progresso (0..1) das partes que se mexem; quem chama decide o frame (na palavra).
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const CORAL = "#FF7A59";
export const MENTA = "var(--ac)";
const TX = "var(--tx)";
const sw = 9;
const L = { fill: "none", stroke: TX, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

// ponto de pressão: bolinha + anel pulsando
export const Ponto: React.FC<{ x: number; y: number; r?: number; on?: boolean; cor?: string }> = ({ x, y, r = 22, on = true, cor = CORAL }) => {
  const f = useCurrentFrame();
  const k = (f % 36) / 36;
  if (!on) return null;
  return (<g><circle cx={x} cy={y} r={r + k * r * 1.6} fill="none" stroke={cor} strokeWidth={Math.max(1.5, r * 0.22)} opacity={1 - k} /><circle cx={x} cy={y} r={r} fill={cor} /></g>);
};

// COLUNA LOMBAR de perfil, estilo ressonância: 5 vértebras + discos. gasto = 0..1 (discos achatam e saltam pra trás, em coral)
export const Coluna: React.FC<{ w?: number; gasto?: number; marca?: number }> = ({ w = 520, gasto = 0, marca = 0 }) => {
  const h = w * 1.6;
  const vs = [0, 1, 2, 3, 4];
  return (
    <svg width={w} height={h} viewBox="0 0 300 480">
      <rect x="0" y="0" width="300" height="480" rx="26" fill="#0B0E10" />
      <path d="M40 40 Q150 10 260 40 L260 440 Q150 470 40 440Z" fill="#14191C" />
      {vs.map((i) => {
        const y = 52 + i * 84, d = i === 3 || i === 4 ? gasto : gasto * 0.5;
        return (
          <g key={i}>
            <rect x={92 + i * 4} y={y} width="112" height="58" rx="14" fill="#C9D2D6" opacity={0.92} />
            <path d={`M${204 + i * 4} ${y + 12} l40 -6 l6 18 l-40 10Z`} fill="#9AA6AB" />
            <rect x={96 + i * 4} y={y + 62 - d * 4} width={104 - 0} height={18 - d * 9} rx="9" fill={d > 0.3 && marca ? CORAL : "#7E8B90"} />
            {d > 0.3 && <ellipse cx={204 + i * 4 + d * 8} cy={y + 71} rx={6 + d * 12} ry={7} fill={marca ? CORAL : "#7E8B90"} />}
          </g>
        );
      })}
    </svg>
  );
};

// BONEQUINHO em pé dobrando o tronco pra frente. p = 0 (em pé) .. 1 (mãos na canela)
export const Curva: React.FC<{ p: number; w?: number; zonas?: number; acende?: number }> = ({ p, w = 620, zonas = 1, acende = -1 }) => {
  const ang = p * 95; // graus que o tronco inclina
  const quadril = { x: 300, y: 330 };
  const rad = (a: number) => (a * Math.PI) / 180;
  const ombro = { x: quadril.x + Math.sin(rad(ang)) * 190, y: quadril.y - Math.cos(rad(ang)) * 190 };
  const cab = { x: quadril.x + Math.sin(rad(ang)) * 255, y: quadril.y - Math.cos(rad(ang)) * 255 };
  const maoY = Math.min(560, ombro.y + 210);
  const maoX = ombro.x - 10 * (1 - p);
  const Z = [{ y: 430, t: "太もも" }, { y: 500, t: "ひざ" }, { y: 570, t: "すね" }];
  return (
    <svg width={w} height={w * 640 / 600} viewBox="20 10 600 640">
      <line x1="80" y1="636" x2="560" y2="636" stroke="var(--tr)" strokeWidth="6" />
      <path {...L} d={`M${quadril.x - 6} ${quadril.y} L${quadril.x - 18} 632 M${quadril.x + 6} ${quadril.y} L${quadril.x + 18} 632`} />
      <path {...L} d={`M${quadril.x} ${quadril.y} L${ombro.x} ${ombro.y} L${maoX} ${maoY}`} />
      <circle cx={cab.x} cy={cab.y} r="36" {...L} />
      {zonas ? Z.map((z, i) => (
        <g key={i}>
          <line x1="130" y1={z.y} x2="236" y2={z.y} stroke={i === acende ? CORAL : "var(--tr)"} strokeWidth="6" strokeDasharray="12 10" />
          <text x="40" y={z.y + 14} fontSize="40" fontWeight="700" fill={i === acende ? CORAL : "var(--tx2)"}>{z.t}</text>
        </g>
      )) : null}
    </svg>
  );
};

// deitado com os joelhos no peito (abraço) ou ponte. modo: "abraco" | "ponte"; p = quanto do movimento
export const Deitado: React.FC<{ modo: "abraco" | "ponte" | "pelve"; p: number; w?: number }> = ({ modo, p, w = 900 }) => {
  const chao = 300;
  if (modo === "abraco") {
    const jx = interpolate(p, [0, 1], [430, 300]), jy = interpolate(p, [0, 1], [180, 150]);
    return (
      <svg width={w} height={w * 270 / 700} viewBox="60 60 700 270">
        <line x1="40" y1={chao + 8} x2="860" y2={chao + 8} stroke="var(--tr)" strokeWidth="6" />
        <circle cx="140" cy={chao - 36} r="36" {...L} />
        <path {...L} d={`M180 ${chao - 30} L330 ${chao - 20} L${jx} ${jy} L${jx + 40 - p * 20} ${chao - 30 - p * 60}`} />
        <path {...L} d={`M220 ${chao - 32} L${jx - 20} ${jy + 30}`} />
        <path d={`M320 ${chao - 4} q40 18 80 0`} fill="none" stroke={MENTA} strokeWidth="8" strokeLinecap="round" opacity={p} />
      </svg>
    );
  }
  if (modo === "ponte") {
    const qy = chao - 20 - p * 90;
    return (
      <svg width={w} height={w * 270 / 700} viewBox="60 60 700 270">
        <line x1="40" y1={chao + 8} x2="860" y2={chao + 8} stroke="var(--tr)" strokeWidth="6" />
        <circle cx="130" cy={chao - 36} r="36" {...L} />
        <path {...L} d={`M170 ${chao - 30} L${400} ${qy} L520 ${chao - 160} L600 ${chao} L640 ${chao}`} />
        <path d={`M400 ${qy - 40} l0 -50 m-18 18 l18 -18 l18 18`} fill="none" stroke={MENTA} strokeWidth="8" strokeLinecap="round" opacity={p > 0.2 ? 1 : 0} />
      </svg>
    );
  }
  return (
    <svg width={w} height={w * 270 / 700} viewBox="60 60 700 270">
      <line x1="40" y1={chao + 8} x2="860" y2={chao + 8} stroke="var(--tr)" strokeWidth="6" />
      <circle cx="130" cy={chao - 36} r="36" {...L} />
      <path {...L} d={`M170 ${chao - 30} L420 ${chao - 20 - p * 10} L540 ${chao - 160} L620 ${chao} L660 ${chao}`} />
    </svg>
  );
};

// acordar no futon segurando a lombar
export const Futon: React.FC<{ p: number; mao?: boolean; w?: number }> = ({ p, mao = true, w = 900 }) => {
  const chao = 330;
  const ang = interpolate(p, [0, 1], [8, 62]);
  const rad = (a: number) => (a * Math.PI) / 180;
  const q = { x: 420, y: chao - 40 };
  const om = { x: q.x - Math.cos(rad(ang)) * 180, y: q.y - Math.sin(rad(ang)) * 180 };
  return (
    <svg width={w} height={w * 0.5} viewBox="90 20 720 360">
      <rect x="120" y={chao - 10} width="660" height="40" rx="18" fill="var(--tr)" />
      <path {...L} d={`M${q.x} ${q.y} L640 ${q.y + 6} L760 ${q.y + 4}`} />
      <path {...L} d={`M${q.x} ${q.y} L${om.x} ${om.y}`} />
      <circle cx={om.x - Math.cos(rad(ang)) * 62} cy={om.y - Math.sin(rad(ang)) * 62} r="34" {...L} />
      {mao && <path {...L} stroke={CORAL} d={`M${om.x + 30} ${om.y + 20} Q${q.x - 40} ${q.y + 30} ${q.x + 10} ${q.y + 6}`} />}
      {mao && <Ponto x={q.x + 6} y={q.y - 6} r={14} />}
    </svg>
  );
};

// a MÃO (dorso) com os 2 pontos do 腰腿点; aperta = 0..1 (polegar descendo)
export const Mao: React.FC<{ w?: number; pontos?: boolean; aperta?: number }> = ({ w = 700, pontos = true, aperta = 0 }) => (
  <svg width={w} height={w * 1.15} viewBox="80 10 220 250">
    <path fill="none" stroke={TX} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M110 245 L104 190 Q100 172 112 168 L118 120 Q120 110 128 110 Q136 110 136 120 L138 164 L142 108 Q144 98 152 98 Q160 98 160 108 L160 164 L166 112 Q168 102 176 102 Q184 102 184 112 L182 168 L190 126 Q192 117 200 118 Q207 120 206 130 L198 192 Q194 220 214 230 L222 236 Q228 242 220 247" />
    <path d="M148 178 L150 208 M172 180 L168 208" stroke={TX} strokeWidth="2" opacity=".35" fill="none" />
    {pontos && <><Ponto x={149} y={206} r={7} /><Ponto x={170} y={208} r={7} /></>}
    {aperta > 0 && <g transform={`translate(0 ${-30 + aperta * 22})`} opacity={Math.min(1, aperta * 3)}><ellipse cx="160" cy="180" rx="22" ry="13" fill="#E8C9A8" stroke={TX} strokeWidth="3" /></g>}
  </svg>
);

// TORNOZELO de lado: 崑崙 entre o maléolo externo e o tendão; gira = 0..1 (seta circular)
export const Tornozelo: React.FC<{ w?: number; gira?: number }> = ({ w = 760, gira = 0 }) => (
  <svg width={w} height={w * 0.62} viewBox="40 10 240 160">
    <path fill="none" stroke={TX} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M120 10 L124 100 Q126 118 112 130 L70 140 Q50 146 54 156 L250 156 Q262 150 250 140 L190 128 Q176 122 178 102 L182 10" />
    <circle cx="160" cy="108" r="11" fill="none" stroke={TX} strokeWidth="5" />
    <path d="M184 30 L186 110" stroke={TX} strokeWidth="2" opacity=".4" />
    <Ponto x={173} y={111} r={6} />
    {gira > 0 && <path d={`M173 ${111 - 18} A18 18 0 ${gira > 0.5 ? 1 : 0} 1 ${173 + 18 * Math.sin(gira * 6.2)} ${111 - 18 * Math.cos(gira * 6.2)}`} fill="none" stroke={MENTA} strokeWidth="3.5" strokeLinecap="round" />}
  </svg>
);

// CORPO (silhueta frontal simples) com a lombar marcada e pontos longe dela (mão e tornozelo)
export const CorpoMapa: React.FC<{ w?: number; lombar?: number; mao?: number; pe?: number; setas?: number }> = ({ w = 520, lombar = 1, mao = 0, pe = 0, setas = 0 }) => (
  <svg width={w} height={w * 1.9} viewBox="0 0 300 570">
    <circle cx="150" cy="60" r="38" {...L} strokeWidth={7} />
    <path {...L} strokeWidth={7} d="M150 98 L150 300 M150 130 L80 250 L60 330 M150 130 L220 250 L240 330 M150 300 L110 548 M150 300 L190 548" />
    {lombar ? <ellipse cx="150" cy="272" rx="40" ry="26" fill={CORAL} opacity={0.35 + 0.35 * lombar} /> : null}
    {mao ? <Ponto x={60} y={334} r={11} cor={"#6FD8BC"} /> : null}
    {pe ? <Ponto x={196} y={540} r={11} cor={"#6FD8BC"} /> : null}
    {setas ? <><path d="M72 320 Q110 290 128 280" fill="none" stroke="#6FD8BC" strokeWidth="5" strokeDasharray="10 8" opacity={setas} /><path d="M192 520 Q190 400 165 296" fill="none" stroke="#6FD8BC" strokeWidth="5" strokeDasharray="10 8" opacity={setas} /></> : null}
  </svg>
);

// CASA: fogo (sinal de dor) e móveis caídos na porta. fogo 0..1 (tamanho), moveis 0..1 (1 = bloqueando), muro = reforço
export const Casa: React.FC<{ w?: number; fogo?: number; moveis?: number; agua?: number; reforco?: number; rotulos?: [string?, string?] }> = ({ w = 900, fogo = 0, moveis = 0, agua = 0, reforco = 0, rotulos = [] }) => {
  const f = useCurrentFrame();
  const fl = (k: number) => Math.sin(f / 3 + k) * 6;
  const s = fogo;
  return (
    <svg width={w} height={w * 0.86} viewBox="0 0 900 780">
      <path d="M90 340 L450 70 L810 340" fill="none" stroke={TX} strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="150" y="330" width="600" height="400" fill="none" stroke={reforco ? MENTA : TX} strokeWidth={reforco ? 18 : 12} rx="8" />
      <rect x="560" y="520" width="130" height="210" fill="none" stroke={TX} strokeWidth="10" />
      {s > 0.02 && (
        <g transform={`translate(330 ${700}) scale(${0.35 + s * 0.9})`}>
          <path d={`M0 0 C-90 -40 -60 -150 ${-10 + fl(1)} -230 C10 -160 60 -170 ${40 + fl(2)} -260 C110 -170 110 -60 0 0Z`} fill={CORAL} />
          <path d={`M0 0 C-40 -20 -30 -90 ${0 + fl(3)} -130 C20 -90 50 -80 ${30 + fl(4)} -150 C70 -80 50 -20 0 0Z`} fill="#FFC46B" />
        </g>
      )}
      {moveis > 0 && (
        <g transform={`translate(${interpolate(moveis, [0, 1], [760, 0])} 0)`} opacity={Math.min(1, moveis * 2)}>
          <rect x="520" y="610" width="200" height="70" rx="10" fill="#8B6B4E" transform="rotate(-14 620 645)" />
          <rect x="580" y="560" width="70" height="150" rx="8" fill="#6E5440" transform="rotate(22 615 635)" />
        </g>
      )}
      {agua > 0 && [0, 1, 2, 3, 4].map((k) => { const y = ((f * 9 + k * 60) % 300) + 380; return <path key={k} d={`M${290 + k * 22} ${y} q-8 14 0 20 q8 -6 0 -20Z`} fill="#7FB0F5" opacity={agua} />; })}
      {rotulos[0] && s > 0.05 && <text x="330" y="300" textAnchor="middle" fontSize="54" fontWeight="800" fill={CORAL}>{rotulos[0]}</text>}
      {rotulos[1] && moveis > 0.5 && <text x="640" y="470" textAnchor="middle" fontSize="54" fontWeight="800" fill="#D9B48F">{rotulos[1]}</text>}
    </svg>
  );
};

// PORTÃO DA DOR: dois sinais correndo até a medula; o do toque chega antes e fecha o portão (fecha 0..1)
export const Portao: React.FC<{ w?: number; dor?: number; toque?: number; fecha?: number }> = ({ w = 960, dor = 0, toque = 0, fecha = 0 }) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 960 720">
    <rect x="720" y="60" width="160" height="600" rx="80" fill="none" stroke={TX} strokeWidth="10" />
    <text x="800" y="710" textAnchor="middle" fontSize="44" fontWeight="700" fill="var(--tx2)">脊髄</text>
    <path d="M60 220 L720 220" stroke="var(--tr)" strokeWidth="16" strokeLinecap="round" />
    <path d="M60 500 L720 500" stroke="var(--tr)" strokeWidth="16" strokeLinecap="round" />
    <text x="60" y="180" fontSize="46" fontWeight="800" fill={CORAL}>痛みの信号</text>
    <text x="60" y="460" fontSize="46" fontWeight="800" fill={MENTA}>押す・さする</text>
    {dor > 0 && <circle cx={60 + dor * 560} cy="220" r="26" fill={CORAL} />}
    {toque > 0 && <circle cx={60 + toque * 660} cy="500" r="26" fill={MENTA} />}
    <g transform={`rotate(${fecha * -90} 720 160)`}><rect x="700" y="160" width="40" height="120" rx="8" fill={fecha > 0.5 ? "#6FD8BC" : TX} /></g>
    {fecha > 0.9 && <text x="560" y="130" textAnchor="middle" fontSize="50" fontWeight="800" fill="#6FD8BC">門が閉じる</text>}
  </svg>
);

// relógio de consultório: setor de tempo curto
export const Relogio: React.FC<{ w?: number; p?: number }> = ({ w = 460, p = 0.15 }) => {
  const r = 190, a = p * Math.PI * 2;
  return (
    <svg width={w} height={w} viewBox="0 0 460 460">
      <circle cx="230" cy="230" r={r} fill="none" stroke={TX} strokeWidth="12" />
      <path d={`M230 230 L230 ${230 - r + 14} A${r - 14} ${r - 14} 0 ${p > 0.5 ? 1 : 0} 1 ${230 + (r - 14) * Math.sin(a)} ${230 - (r - 14) * Math.cos(a)}Z`} fill={CORAL} opacity=".85" />
      <line x1="230" y1="230" x2="230" y2="90" stroke={TX} strokeWidth="12" strokeLinecap="round" />
      <line x1="230" y1="230" x2={230 + 110 * Math.sin(a)} y2={230 - 110 * Math.cos(a)} stroke={TX} strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
};

// presente
export const Presente: React.FC<{ w?: number; abre?: number }> = ({ w = 360, abre = 0 }) => (
  <svg width={w} height={w} viewBox="0 0 360 360">
    <rect x="50" y="150" width="260" height="190" rx="14" fill="none" stroke={TX} strokeWidth="12" />
    <g transform={`translate(0 ${-abre * 50}) rotate(${-abre * 12} 50 150)`}><rect x="34" y="100" width="292" height="60" rx="12" fill="none" stroke={TX} strokeWidth="12" /><path d="M180 100 C130 30 90 70 180 100 C270 70 230 30 180 100" fill="none" stroke={MENTA} strokeWidth="12" /></g>
    <line x1="180" y1="160" x2="180" y2="340" stroke={MENTA} strokeWidth="14" />
  </svg>
);

// envelope de e-mail
export const Envelope: React.FC<{ w?: number }> = ({ w = 340 }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 340 240"><rect x="10" y="10" width="320" height="220" rx="22" fill="none" stroke={TX} strokeWidth="12" /><path d="M20 30 L170 140 L320 30" fill="none" stroke={TX} strokeWidth="12" strokeLinejoin="round" /></svg>
);
