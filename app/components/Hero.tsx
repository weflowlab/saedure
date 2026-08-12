import Image from "next/image";

const pillars = [
  { ko: "전통", en: "HERITAGE" },
  { ko: "예술", en: "ART" },
  { ko: "기술", en: "TECHNOLOGY" },
  { ko: "세계", en: "GLOBAL" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center bg-ink pb-16 pt-28 md:pt-36"
    >
      <div className="section-shell flex flex-col items-center text-center">
        {/* Masthead */}
        <h1 className="font-serif text-7xl font-bold leading-none tracking-tight text-brand md:text-8xl lg:text-9xl">
          새두레
        </h1>
        <p className="mt-5 text-xs font-semibold tracking-[0.45em] text-paper-dim md:text-sm">
          SAEDURE PERFORMING ARTS
        </p>

        {/* Copy */}
        <p className="mt-10 max-w-3xl font-serif text-xl leading-relaxed text-paper md:text-2xl">
          History into Future — 역사와 문화의 기억을 미래의 예술로
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper-dim md:text-lg">
          전통과 첨단기술, 역사와 미래, 예술과 과학이 서로 만나 새로운
          공연예술과 문화콘텐츠를 창조하는 것, 그것이 ㈜새두레가 추구하는
          길입니다.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center bg-brand px-8 py-4 text-sm font-semibold tracking-wider text-white transition-colors hover:bg-brand-soft"
          >
            프로젝트 보기
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center border border-line-strong px-8 py-4 text-sm font-semibold tracking-wider text-paper transition-colors hover:border-paper-dim"
          >
            새두레 이야기
          </a>
        </div>

        {/* Four pillars */}
        <div className="mt-14 grid w-full max-w-3xl grid-cols-2 border-y border-line md:grid-cols-4 md:divide-x md:divide-line">
          {pillars.map((pillar) => (
            <div
              key={pillar.en}
              className="flex flex-col items-center gap-2 px-4 py-6"
            >
              <span className="font-serif text-xl font-bold text-paper md:text-2xl">
                {pillar.ko}
              </span>
              <span className="text-[0.6875rem] font-semibold tracking-[0.3em] text-brand">
                {pillar.en}
              </span>
            </div>
          ))}
        </div>

        {/* Cinematic banner — framed dark image on the light ground */}
        <div className="relative mt-14 aspect-[21/9] w-full overflow-hidden rounded-xl">
          <Image
            src="/images/baekgang/baekgang-01.jpg"
            alt="초대형 곡면 스크린에 백제 유민과 당나라 함선 영상이 펼쳐지는 몰입형 XR 공연장 전경 컨셉아트"
            fill
            sizes="(min-width: 1152px) 66rem, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
          <span className="absolute bottom-4 left-4 bg-black/55 px-3 py-1.5 text-sm font-medium tracking-[0.2em] text-white md:text-base">
            백강만엽 白江萬葉 컨셉아트
          </span>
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
