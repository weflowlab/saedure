const pillars = [
  { ko: "전통", en: "HERITAGE", hanja: "傳" },
  { ko: "예술", en: "ART", hanja: "藝" },
  { ko: "기술", en: "TECHNOLOGY", hanja: "技" },
  { ko: "세계", en: "GLOBAL", hanja: "世" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-ink pb-16 pt-28 md:pt-36"
    >
      {/* 시안풍 물결 배경 — 실크 광택 + 반짝임 + 흐르는 애니메이션 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* 뒷물결 (느리게) */}
        <div className="absolute bottom-0 left-0 h-[90%] w-[200%] md:h-[76%] [animation:hero-bob_9s_ease-in-out_infinite] origin-bottom">
          <div className="h-full w-full [animation:hero-drift_22s_linear_infinite]">
            <svg
              className="h-full w-full"
              viewBox="0 0 2880 680"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="hw-a" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#ffb257" stopOpacity="0.8" />
                  <stop offset="0.55" stopColor="#ff8c1f" stopOpacity="0.4" />
                  <stop offset="1" stopColor="#fdfbf7" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,320 C240,195 480,445 720,320 C960,195 1200,445 1440,320 C1680,195 1920,445 2160,320 C2400,195 2640,445 2880,320 L2880,680 L0,680 Z"
                fill="url(#hw-a)"
              />
            </svg>
          </div>
        </div>

        {/* 중간 물결 */}
        <div className="absolute bottom-0 left-0 h-[90%] w-[200%] md:h-[76%] [animation:hero-bob_7s_ease-in-out_1.4s_infinite] origin-bottom">
          <div className="h-full w-full [animation:hero-drift_14s_linear_infinite]">
            <svg
              className="h-full w-full"
              viewBox="0 0 2880 680"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="hw-b" x1="0" y1="1" x2="0" y2="0.1">
                  <stop offset="0" stopColor="#f96d07" stopOpacity="0.8" />
                  <stop offset="0.6" stopColor="#ff9e3d" stopOpacity="0.42" />
                  <stop offset="1" stopColor="#ffd9a8" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path
                d="M0,450 C240,330 480,575 720,450 C960,330 1200,575 1440,450 C1680,330 1920,575 2160,450 C2400,330 2640,575 2880,450 L2880,680 L0,680 Z"
                fill="url(#hw-b)"
              />
              <path
                d="M0,450 C240,330 480,575 720,450 C960,330 1200,575 1440,450 C1680,330 1920,575 2160,450 C2400,330 2640,575 2880,450"
                stroke="#fff1de"
                strokeOpacity="0.8"
                strokeWidth="1.6"
              />
            </svg>
          </div>
        </div>

        {/* 앞물결 (빠르게, 진한 주황) */}
        <div className="absolute bottom-0 left-0 h-[90%] w-[200%] md:h-[76%] [animation:hero-bob_5.5s_ease-in-out_0.7s_infinite] origin-bottom">
          <div className="h-full w-full [animation:hero-drift_9s_linear_infinite]">
            <svg
              className="h-full w-full"
              viewBox="0 0 2880 680"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="hw-c" x1="0" y1="1" x2="0" y2="0.2">
                  <stop offset="0" stopColor="#e85d04" stopOpacity="0.85" />
                  <stop offset="0.65" stopColor="#ff9233" stopOpacity="0.4" />
                  <stop offset="1" stopColor="#ffc178" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <path
                d="M0,565 C240,470 480,650 720,565 C960,470 1200,650 1440,565 C1680,470 1920,650 2160,565 C2400,470 2640,650 2880,565 L2880,680 L0,680 Z"
                fill="url(#hw-c)"
              />
              <path
                d="M0,565 C240,470 480,650 720,565 C960,470 1200,650 1440,565 C1680,470 1920,650 2160,565 C2400,470 2640,650 2880,565"
                stroke="#ffb257"
                strokeOpacity="0.8"
                strokeWidth="1.8"
              />
            </svg>
          </div>
        </div>

        {/* 빛 번짐 + 반짝이 (고정 오버레이) */}
        <svg
          className="absolute bottom-0 left-0 h-[80%] w-full md:h-[68%]"
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <radialGradient id="hw-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#fffdf8" stopOpacity="0.95" />
              <stop offset="0.4" stopColor="#ffe3b8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#ffb257" stopOpacity="0" />
            </radialGradient>
            <filter id="hw-soft" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            <filter id="hw-blur2" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </defs>
          <ellipse
            cx="880"
            cy="480"
            rx="430"
            ry="95"
            fill="url(#hw-glow)"
            filter="url(#hw-soft)"
            className="[animation:hero-twinkle_4s_ease-in-out_infinite]"
          />
          <g className="[animation:hero-twinkle_2.1s_ease-in-out_infinite]" fill="#fff">
            <circle cx="180" cy="470" r="2.6" />
            <circle cx="365" cy="420" r="1.8" />
            <circle cx="705" cy="512" r="2.2" />
            <circle cx="1042" cy="468" r="2.8" />
            <circle cx="1275" cy="415" r="1.8" />
            <circle cx="82" cy="530" r="1.6" />
            <circle cx="1408" cy="500" r="2" />
          </g>
          <g
            className="[animation:hero-twinkle_3s_ease-in-out_1s_infinite]"
            fill="#ffd9a8"
          >
            <circle cx="255" cy="545" r="2" />
            <circle cx="512" cy="480" r="2.4" />
            <circle cx="838" cy="435" r="1.6" />
            <circle cx="958" cy="555" r="3" />
            <circle cx="1188" cy="505" r="1.9" />
            <circle cx="1382" cy="452" r="2.3" />
            <circle cx="435" cy="560" r="1.5" />
            <circle cx="668" cy="450" r="1.4" />
          </g>
          <g
            className="[animation:hero-twinkle_1.6s_ease-in-out_0.5s_infinite]"
            fill="#fff"
            filter="url(#hw-blur2)"
          >
            <circle cx="620" cy="545" r="3.8" />
            <circle cx="905" cy="490" r="4.4" />
            <circle cx="1120" cy="545" r="3.4" />
            <circle cx="300" cy="490" r="3" />
          </g>
          <g
            className="[animation:hero-twinkle_2.6s_ease-in-out_1.8s_infinite]"
            fill="#fffdf8"
          >
            <circle cx="150" cy="580" r="1.7" />
            <circle cx="560" cy="590" r="2.2" />
            <circle cx="782" cy="565" r="1.5" />
            <circle cx="1055" cy="600" r="2.5" />
            <circle cx="1330" cy="570" r="1.8" />
          </g>
        </svg>
      </div>


      <div className="section-shell relative z-10 flex flex-col items-center text-center">
        {/* Masthead */}
        <h1 className="text-6xl font-black leading-none tracking-tight text-brand sm:text-7xl md:text-8xl lg:text-9xl">
          SAE DU RE
        </h1>
        <p className="mt-6 text-base font-semibold tracking-[0.45em] text-brand md:text-xl">
          PERFORMING ARTS
        </p>

        {/* Copy */}
        <p className="mt-10 max-w-3xl font-serif text-xl leading-relaxed text-paper md:text-2xl">
          History into Future{" "}
          <br className="md:hidden" />— 역사와 문화의 기억을 미래의 예술로
        </p>
        <p className="mt-6 max-w-4xl text-base leading-relaxed text-paper-dim md:text-lg">
          전통과 첨단기술, 역사와 미래, 예술과 과학이 서로 만나{" "}
          <br className="hidden md:block" />
          새로운 공연예술과 문화콘텐츠를 창조하는 것, 그것이 ㈜새두레가 추구하는 길입니다.
        </p>

        {/* Four pillars */}
        <div className="mt-14 grid w-full max-w-3xl grid-cols-2 border-y border-line md:grid-cols-4 md:divide-x md:divide-line">
          {pillars.map((pillar) => (
            <div
              key={pillar.en}
              className="flex flex-col items-center gap-2 px-4 py-6"
            >
              <span
                aria-hidden
                className="font-serif text-2xl font-semibold text-gold md:text-3xl"
              >
                {pillar.hanja}
              </span>
              <span className="font-serif text-xl font-bold text-paper md:text-2xl">
                {pillar.ko}
              </span>
              <span className="text-[0.6875rem] font-semibold tracking-[0.3em] text-brand">
                {pillar.en}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <span className="text-[0.625rem] font-medium tracking-[0.35em] text-paper-faint">
            SCROLL
          </span>
          <span className="h-12 w-px animate-pulse bg-paper-dim/60" aria-hidden />
        </div>
      </div>
    </section>
  );
}
