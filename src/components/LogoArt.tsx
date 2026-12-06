import { useId, type CSSProperties, type ReactNode } from "react";

/*
 * Inline SVG logos with a hover-only "draw-on" animation.
 *
 * Classes (animated only while the parent .company-card is hovered/focused — see index.css):
 *   .trace – outline helper stroke: draws in, then fades out as the fill returns
 *   .ink   – solid fill: hidden on hover start, fades back in after the outline draws
 *   .draw  – a stroke that is part of the logo: redraws itself from nothing
 *   .wipe  – wordmark text: revealed left-to-right
 *   .shine – a light sweep across the mark
 * At rest every logo renders as its final, static state.
 */

export type LogoId =
  | "tesla"
  | "nokia"
  | "ciena"
  | "ford"
  | "masv"
  | "heartai"
  | "kalim"
  | "playver"
  | "encrypted"
  | "lettuceeat"
  | "cryptopulse";

/** Per-element animation delay. */
const at = (delay: number): CSSProperties => ({ "--d": `${delay}s` }) as CSSProperties;

const Svg = ({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) => (
  <svg
    viewBox={viewBox}
    className={`logo-svg${className ? ` ${className}` : ""}`}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const TESLA_T =
  "M12 5.362l2.475-3.026s4.245.09 8.471 2.054c-1.082 1.636-3.231 2.438-3.231 2.438-.146-1.439-1.154-1.79-4.354-1.79L12 24 8.619 5.034c-3.18 0-4.188.354-4.335 1.792 0 0-2.146-.795-3.229-2.43C5.28 2.431 9.525 2.34 9.525 2.34L12 5.362zm0-3.899c3.415-.03 7.326.528 11.328 2.28.535-.968.672-1.395.672-1.395C19.625.612 15.528.015 12 0 8.472.015 4.375.61 0 2.25c0 0 .195.525.672 1.394C4.674 1.89 8.585 1.432 12 1.46v.003z";

const NOKIA =
  "M114.194 1.145c-21.865 0-38.831 15.914-38.831 38.698 0 23.81 16.965 38.699 38.831 38.698s38.866-14.889 38.831-38.698c-.032-21.587-16.965-38.698-38.831-38.698zm0 10.654c15.258 0 27.627 11.484 27.627 28.044 0 16.867-12.369 28.045-27.627 28.045S86.567 56.709 86.567 39.843c0-16.561 12.369-28.044 27.627-28.044zm119.913-9.376v74.839h11.224V2.423zm-30.985 0l-41.655 37.419 41.655 37.42h16.702l-41.718-37.42 41.718-37.419zM296.843 0l-6.092 11.252 20.667 38.388h-41.447l-14.953 27.623h12.348l9.03-16.573h40.895l9.029 16.573h12.347zM0 0v77.263h11.455v-51.06L70.98 79.686V63.667z";

// Traced from the official wordmark: c, i+e, a, n, a-counter, e-counter, i-dot.
const CIENA = [
  "M164 502C109 496 72 480 42 450C13 419-2 374 0 322C3 254 48 193 113 170C156 154 214 155 257 171L265 174L265 212L265 249L255 245C201 227 142 242 116 282C101 305 98 337 108 366C123 410 174 431 242 421C251 420 271 415 276 413C278 413 278 416 278 450L278 488L267 491C244 498 220 502 190 502C178 503 167 503 164 502Z",
  "M402 502C361 495 335 472 326 436C320 416 321 419 320 290L320 168L369 168L418 168L418 282L418 396L421 403C427 423 440 434 459 437C470 439 487 436 503 430L506 429L502 423C489 402 480 373 478 341C471 243 542 165 643 158C713 154 765 195 768 256C770 314 732 360 644 404C638 408 633 410 633 411C633 412 640 415 648 418C680 428 726 427 759 415C763 413 767 412 767 412C768 412 768 428 768 448L768 485L757 488C682 513 594 505 545 469L540 465L530 470C505 485 477 496 452 500C437 503 412 503 402 502Z",
  "M1266 502C1211 495 1175 454 1175 397C1175 346 1209 310 1269 298C1279 296 1283 296 1307 296C1339 296 1350 297 1383 307L1385 307L1384 299C1380 250 1345 230 1277 240C1256 242 1236 248 1212 257C1205 259 1200 261 1199 261C1199 261 1199 244 1199 224L1199 187L1202 186C1227 175 1276 163 1307 160C1402 150 1460 180 1477 246C1482 267 1482 267 1483 384L1483 493L1437 493L1391 493L1391 469L1390 446L1386 452C1365 488 1315 508 1266 502Z",
  "M822 330L822 168L868 168L914 168L914 204C914 225 914 239 915 238C916 236 917 233 918 229C936 184 987 154 1039 159C1091 164 1124 195 1134 251C1135 260 1135 272 1136 377L1136 493L1087 493L1038 493L1038 400C1038 292 1038 288 1030 271C1012 233 950 236 929 277C920 293 921 287 920 396L920 493L871 493L822 493L822 330Z",
  "M1337 435C1364 429 1383 401 1384 368L1384 358L1379 354C1362 344 1334 340 1315 346C1288 352 1272 375 1276 400C1280 428 1306 443 1337 435Z",
  "M602 377C642 348 664 317 668 284C672 252 653 232 626 240C590 250 569 311 584 358C588 368 594 381 597 381C597 381 600 379 602 377Z",
  "M358 118C312 110 294 52 327 18C369-24 439 15 426 73C419 103 388 123 358 118Z",
];

const MASV_SHAPES = [
  "M88.06 64.73h-9.22L67.22 34.3 54.1 64.73h-7.56L34.92 34.3 21.8 64.73h-9.36l22.97-53.25 15.18 39.75 17.12-39.74z",
  "M136.3 64.73h-9.22l-11.63-30.41-13.11 30.41h-9.36l22.97-53.25z",
  "M203.02 64.73l-20.2-53.25h9.22l11.47 30.24 12.95-30.24h9.36z",
  "M165.81 20.84c-1.8-.9-3.65-1.35-5.55-1.35-1.25 0-2.4.15-3.45.44s-1.94.71-2.66 1.24c-.73.53-1.3 1.17-1.72 1.89-.43.73-.64 1.55-.64 2.48 0 1.17.3 2.15.9 2.95.6.8 1.4 1.53 2.4 2.19s2.2 1.29 3.6 1.89c1.4.61 2.9 1.27 4.5 2 2.2.87 4.21 1.77 6.04 2.7 1.82.92 3.41 1.97 4.76 3.13 1.35 1.17 2.41 2.53 3.19 4.08.77 1.55 1.16 3.47 1.16 5.75 0 1.94-.41 3.79-1.24 5.54s-2.01 3.29-3.56 4.63-3.46 2.39-5.74 3.17c-2.28.78-4.89 1.17-7.84 1.17-2 0-3.93-.22-5.77-.66-1.85-.44-3.59-1.09-5.21-1.97-1.63-.87-3.09-1.93-4.39-3.17s-2.43-2.66-3.38-4.26l6.98-5.03c1.4 2.38 3.14 4.14 5.21 5.28s4.31 1.71 6.71 1.71c1.45 0 2.72-.18 3.83-.55 1.1-.36 2.04-.82 2.81-1.38s1.37-1.2 1.8-1.93c.42-.73.64-1.48.64-2.26 0-1.17-.28-2.16-.83-2.99s-1.33-1.58-2.33-2.26c-1-.68-2.23-1.32-3.67-1.93-1.45-.61-3.08-1.3-4.88-2.08-1.9-.83-3.74-1.66-5.51-2.51-1.78-.85-3.35-1.86-4.72-3.02-1.38-1.17-2.48-2.54-3.3-4.12-.82-1.58-1.24-3.51-1.24-5.79 0-2.04.44-3.93 1.31-5.68.87-1.75 2.09-3.27 3.64-4.55 1.55-1.29 3.41-2.29 5.59-3.02 2.17-.73 4.56-1.09 7.16-1.09 1.6 0 3.21.17 4.84.51 1.62.34 3.19.87 4.69 1.6s2.89 1.66 4.16 2.8c1.28 1.14 2.36 2.51 3.26 4.12l-6.75 4.73c-1.4-2.04-3-3.51-4.8-4.41z",
];

/** `uid` keeps gradient/clip ids unique when the same logo appears on several cards. */
const LOGOS: Record<LogoId, (uid: string) => JSX.Element> = {
  // Two "headlight" brows sweep in from the edges, the stem drops, then the badge fills.
  tesla: () => (
    <Svg viewBox="-1 -1 26 26" className="logo-tall">
      <g fill="none" stroke="currentColor" strokeWidth={0.55}>
        <path className="trace" pathLength={1} style={at(0)} d="M2.3 6.4 1.9 4.4Q6.2 2.8 10.4 4.5" />
        <path className="trace" pathLength={1} style={at(0)} d="M21.7 6.4l.4-2Q17.8 2.8 13.6 4.5" />
        <path className="trace" pathLength={1} style={at(0.45)} d="M12 5.2V23" />
        <path className="trace" pathLength={1} style={at(0.6)} d="M.6 2.5Q12-1.7 23.4 2.5" />
      </g>
      <path className="ink" style={at(1)} fill="currentColor" d={TESLA_T} />
    </Svg>
  ),

  nokia: () => (
    <Svg viewBox="-2 -2 342.667 83.687">
      <path className="trace" pathLength={1} style={at(0)} d={NOKIA} fill="none" stroke="currentColor" strokeWidth={1.6} />
      <path className="ink" style={at(0.95)} d={NOKIA} fill="currentColor" />
    </Svg>
  ),

  ciena: () => (
    <Svg viewBox="-6 -6 1500 516">
      <g fill="none" stroke="currentColor" strokeWidth={7}>
        {CIENA.map((d, i) => (
          <path key={i} className="trace" pathLength={1} style={at(i * 0.07)} d={d} />
        ))}
      </g>
      <path className="ink" style={at(1)} fill="currentColor" fillRule="evenodd" d={CIENA.join("")} />
    </Svg>
  ),

  // Ford's artwork is a 30-part gradient badge, so it stays an image: the oval rim draws, then a light sweep.
  ford: (uid) => (
    <Svg viewBox="-2 -2 304 116.5">
      <defs>
        <clipPath id={`${uid}-oval`}>
          <ellipse cx="150" cy="56.25" rx="147.5" ry="54" />
        </clipPath>
        <linearGradient id={`${uid}-shine`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <image className="ink" style={at(0.75)} href="/logos/ford.svg" width="300" height="112.5" />
      <ellipse
        className="trace"
        pathLength={1}
        style={at(0)}
        cx="150"
        cy="56.25"
        rx="148.5"
        ry="55"
        fill="none"
        stroke="#9cc6ff"
        strokeWidth={2.5}
      />
      <g clipPath={`url(#${uid}-oval)`}>
        <g transform="skewX(-18)">
          <rect className="shine" style={at(1.05)} x="-90" y="-10" width="70" height="135" fill={`url(#${uid}-shine)`} />
        </g>
      </g>
    </Svg>
  ),

  masv: (uid) => (
    <Svg viewBox="10 9 230 58">
      <defs>
        <linearGradient id={`${uid}-fill`} x1="11.96" x2="232.42" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#49bfa8" />
          <stop offset=".33" stopColor="#2abfcc" />
          <stop offset=".66" stopColor="#0b9fcc" />
          <stop offset="1" stopColor="#1e85c2" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#7ee7dc" strokeWidth={1}>
        {MASV_SHAPES.map((d, i) => (
          <path key={i} className="trace" pathLength={1} style={at(i * 0.12)} d={d} />
        ))}
      </g>
      <g className="ink" style={at(1.05)} fill={`url(#${uid}-fill)`}>
        {MASV_SHAPES.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </Svg>
  ),

  heartai: () => (
    <Svg viewBox="30 20 410 140" className="logo-project">
      <path className="draw" pathLength={1} style={at(0)} d="M94 137C64 115 42 95 42 68c0-21 15-36 35-36 13 0 25 7 32 19 7-12 19-19 32-19 20 0 35 15 35 36 0 27-22 47-67 79z" fill="none" stroke="#fb7185" strokeWidth={6} strokeLinejoin="round" />
      <path className="draw" pathLength={1} style={at(0.45)} d="M55 91h28l11-25 17 50 14-34 10 9h28" fill="none" stroke="#fda4af" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <text className="wipe" style={at(0.35)} x="201" y="108" fill="#fff7ed" fontFamily="Arial, sans-serif" fontSize="52" fontWeight="700">HeartAI</text>
    </Svg>
  ),

  kalim: () => (
    <Svg viewBox="40 22 330 136" className="logo-project">
      <circle className="draw" pathLength={1} style={at(0)} cx="108" cy="90" r="54" fill="none" stroke="#a78bfa" strokeWidth={5} transform="rotate(-90 108 90)" />
      <text className="ink" style={at(0.55)} x="108" y="111" fill="#ede9fe" fontFamily="Georgia, serif" fontSize="67" textAnchor="middle">ك</text>
      <text className="wipe" style={at(0.35)} x="188" y="106" fill="#f8fafc" fontFamily="Arial, sans-serif" fontSize="52" fontWeight="700">Kalim</text>
    </Svg>
  ),

  playver: () => (
    <Svg viewBox="30 22 370 136" className="logo-project">
      <circle className="draw" pathLength={1} style={at(0)} cx="98" cy="90" r="58" fill="none" stroke="#38bdf8" strokeWidth={5} opacity={0.45} transform="rotate(-90 98 90)" />
      <path className="trace" pathLength={1} style={at(0.15)} d="M58 52l78 38-78 38z" fill="none" stroke="#38bdf8" strokeWidth={3} />
      <path className="ink" style={at(0.85)} d="M58 52l78 38-78 38z" fill="#38bdf8" />
      <text className="wipe" style={at(0.35)} x="177" y="106" fill="#f8fafc" fontFamily="Arial, sans-serif" fontSize="50" fontWeight="700">PlayVer</text>
    </Svg>
  ),

  encrypted: () => (
    <Svg viewBox="40 24 420 132" className="logo-project">
      <rect className="draw" pathLength={1} style={at(0)} x="52" y="78" width="88" height="68" rx="14" fill="none" stroke="#818cf8" strokeWidth={6} />
      <path className="draw shackle" pathLength={1} style={at(0.3)} d="M70 78V62a26 26 0 0152 0v16" fill="none" stroke="#818cf8" strokeWidth={6} />
      <circle className="ink" style={at(0.85)} cx="96" cy="108" r="7" fill="#c7d2fe" />
      <text className="wipe" style={at(0.35)} x="170" y="108" fill="#f8fafc" fontFamily="Arial, sans-serif" fontSize="46" fontWeight="700">Encrypted</text>
    </Svg>
  ),

  lettuceeat: () => (
    <Svg viewBox="38 26 432 128" className="logo-project">
      <path className="trace" pathLength={1} style={at(0)} d="M49 127c3-54 34-87 91-88-3 55-34 84-91 88z" fill="none" stroke="#4ade80" strokeWidth={3} />
      <path className="ink" style={at(0.75)} d="M49 127c3-54 34-87 91-88-3 55-34 84-91 88z" fill="#4ade80" />
      <path className="draw" pathLength={1} style={at(0.95)} d="M54 122c23-28 46-49 76-69" fill="none" stroke="#052e16" strokeWidth={6} strokeLinecap="round" />
      <text className="wipe" style={at(0.35)} x="168" y="108" fill="#f8fafc" fontFamily="Arial, sans-serif" fontSize="46" fontWeight="700">LettuceEat</text>
    </Svg>
  ),

  cryptopulse: () => (
    <Svg viewBox="26 30 470 120" className="logo-project">
      <path className="draw" pathLength={1} style={at(0)} d="M36 96h35l16-42 25 83 24-61 17 20h25" fill="none" stroke="#f59e0b" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      <text className="wipe" style={at(0.35)} x="198" y="108" fill="#f8fafc" fontFamily="Arial, sans-serif" fontSize="44" fontWeight="700">CryptoPulse</text>
    </Svg>
  ),
};

export const LogoArt = ({ id }: { id: LogoId }) => {
  // useId() returns ":r1:"-style strings; strip the colons so they're safe inside url(#…).
  const uid = `logo${useId().replace(/:/g, "")}`;
  return LOGOS[id](uid);
};
