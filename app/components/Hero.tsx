const pillars = [
  { ko: "전통", en: "HERITAGE", hanja: "傳" },
  { ko: "예술", en: "ART", hanja: "藝" },
  { ko: "기술", en: "TECHNOLOGY", hanja: "技" },
  { ko: "세계", en: "GLOBAL", hanja: "世" },
];

/* 남색 배경 위 파랑→초록→노랑→주황 그라데이션 라인 다발
 * (고객 제공 배경 이미지를 코드로 재현, 좌우로 흐르고 위아래로 출렁이는 '영상' 효과)
 * 곡선은 1440 주기로 반복되어 이음새 없이 무한 루프된다. */
const LINE_COUNT = 14;
const LINE_GAP = 11;
const basePath = (offset: number) =>
  `M0,${380 + offset} C240,${255 + offset} 480,${505 + offset} 720,${380 + offset} ` +
  `C960,${255 + offset} 1200,${505 + offset} 1440,${380 + offset} ` +
  `C1680,${255 + offset} 1920,${505 + offset} 2160,${380 + offset} ` +
  `C2400,${255 + offset} 2640,${505 + offset} 2880,${380 + offset}`;

function LineBundle({ opacity }: { opacity: number }) {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 2880 680"
      preserveAspectRatio="none"
      fill="none"
      style={{ opacity }}
    >
      <defs>
        <linearGradient
          id={`hero-lines-${opacity}`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="2880"
          y2="0"
        >
          <stop offset="0" stopColor="#2b3cff" />
          <stop offset="0.2" stopColor="#35d17a" />
          <stop offset="0.38" stopColor="#ffd21f" />
          <stop offset="0.5" stopColor="#ff8a00" />
          <stop offset="0.62" stopColor="#ffd21f" />
          <stop offset="0.8" stopColor="#35d17a" />
          <stop offset="1" stopColor="#2b3cff" />
        </linearGradient>
      </defs>
      {Array.from({ length: LINE_COUNT }, (_, i) => (
        <path
          key={i}
          d={basePath(i * LINE_GAP)}
          stroke={`url(#hero-lines-${opacity})`}
          strokeWidth="1.6"
          strokeOpacity={0.35 + (0.65 * i) / LINE_COUNT}
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#050048] pb-16 pt-28 md:pt-36"
    >
      {/* 남색 배경 + 흐르는 그라데이션 라인 (영상 느낌) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* 좌상단 보랏빛 광원 */}
        <div className="absolute -left-1/4 -top-1/4 h-[80%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(38,10,140,0.9)_0%,rgba(5,0,72,0)_70%)]" />

        {/* 뒤 라인 다발 (느리게, 은은하게) */}
        <div className="absolute bottom-[8%] left-0 h-[70%] w-[200%] origin-bottom [animation:hero-bob_11s_ease-in-out_1.8s_infinite]">
          <div className="h-full w-full [animation:hero-drift_38s_linear_infinite]">
            <LineBundle opacity={0.28} />
          </div>
        </div>

        {/* 앞 라인 다발 */}
        <div className="absolute bottom-0 left-0 h-[74%] w-[200%] origin-bottom [animation:hero-bob_8s_ease-in-out_infinite]">
          <div className="h-full w-full [animation:hero-drift_24s_linear_infinite]">
            <LineBundle opacity={0.95} />
          </div>
        </div>

        {/* 별처럼 깜빡이는 입자 */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="#fff"
        >
          <g className="[animation:hero-twinkle_3.2s_ease-in-out_infinite]">
            <circle cx="220" cy="180" r="1.6" opacity="0.7" />
            <circle cx="640" cy="120" r="1.2" opacity="0.5" />
            <circle cx="1090" cy="210" r="1.8" opacity="0.6" />
            <circle cx="1330" cy="140" r="1.3" opacity="0.5" />
          </g>
          <g className="[animation:hero-twinkle_4.4s_ease-in-out_1.5s_infinite]">
            <circle cx="420" cy="250" r="1.4" opacity="0.6" />
            <circle cx="880" cy="160" r="1.7" opacity="0.7" />
            <circle cx="1210" cy="320" r="1.2" opacity="0.5" />
            <circle cx="120" cy="330" r="1.5" opacity="0.55" />
          </g>
        </svg>
      </div>

      <div className="section-shell relative z-10 flex flex-col items-center text-center">
        {/* Masthead */}
        <h1 className="text-6xl font-black leading-none tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
          SAE DU RE
        </h1>
        <p className="mt-6 text-base font-semibold tracking-[0.45em] text-[#ffb257] md:text-xl">
          PERFORMING ARTS
        </p>

        {/* Copy */}
        <p className="mt-10 max-w-3xl font-serif text-xl leading-relaxed text-white md:text-2xl">
          History into Future{" "}
          <br className="md:hidden" />— 역사와 문화의 기억을 미래의 예술로
        </p>
        <p className="mt-6 max-w-4xl text-base leading-relaxed text-white/75 md:text-lg">
          전통과 첨단기술, 역사와 미래, 예술과 과학이 서로 만나{" "}
          <br className="hidden md:block" />
          새로운 공연예술과 문화콘텐츠를 창조하는 것, 그것이 ㈜새두레가 추구하는 길입니다.
        </p>

        {/* Four pillars */}
        <div className="mt-14 grid w-full max-w-3xl grid-cols-2 border-y border-white/15 md:grid-cols-4 md:divide-x md:divide-white/15">
          {pillars.map((pillar) => (
            <div
              key={pillar.en}
              className="flex flex-col items-center gap-2 px-4 py-6"
            >
              <span
                aria-hidden
                className="font-serif text-2xl font-semibold text-[#ffd21f] md:text-3xl"
              >
                {pillar.hanja}
              </span>
              <span className="font-serif text-xl font-bold text-white md:text-2xl">
                {pillar.ko}
              </span>
              <span className="text-[0.6875rem] font-semibold tracking-[0.3em] text-[#ff9e3d]">
                {pillar.en}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <span className="text-[0.625rem] font-medium tracking-[0.35em] text-white/50">
            SCROLL
          </span>
          <span className="h-12 w-px animate-pulse bg-white/40" aria-hidden />
        </div>
      </div>
    </section>
  );
}
