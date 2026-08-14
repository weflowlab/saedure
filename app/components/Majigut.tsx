import Image from "next/image";

const conceptArt = [
  {
    src: "/images/majigut/majigut-02.webp",
    alt: "구름 바다 위를 용이 이끄는 수레가 날아가는 모습을 그린 환상적인 마지굿 컨셉 회화",
    caption: "하늘을 나는 용거(龍車) — 마지굿 컨셉 회화",
  },
  {
    src: "/images/majigut/majigut-05.webp",
    alt: "고구려 장군총 사진과 삼족오, 태양을 쏘는 이예가 새겨진 탁본을 함께 담은 마지굿 역사 레퍼런스 자료",
    caption: "고구려 장군총과 삼족오 — 역사 레퍼런스",
  },
  {
    src: "/images/majigut/majigut-06.webp",
    alt: "한국 전통 좌고와 붉은 문양이 그려진 샤먼 북을 나란히 비교한 전통 타악기 레퍼런스 이미지",
    caption: "전통 타악기 — 좌고와 무고(巫鼓)",
  },
];

export default function Majigut() {
  return (
    <section
      id="majigut"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      {/* 공연 실황 텍스처 — 흑백으로 옅게 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] select-none md:h-[34rem]"
      >
        <div className="absolute inset-y-0 left-0 w-1/2">
          <Image
            src="/images/performance/performance-04.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover opacity-[0.09] grayscale"
          />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2">
          <Image
            src="/images/performance/performance-06.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover opacity-[0.09] grayscale"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
      </div>

      <div className="section-shell relative">
        <p className="eyebrow">Majigut 迎鼓</p>
        <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          마지굿 <span className="text-paper-dim">迎鼓</span>
        </h2>
        <p className="mt-4 text-sm font-semibold tracking-[0.2em] text-gold md:text-base">
          A NEW VISION OF KOREAN RITUAL PERFORMANCE
        </p>

        <p className="mt-10 max-w-3xl text-base leading-loose text-paper-dim md:text-lg">
          마지굿은 한국 고대의 제천의례와 공동체적 놀이정신을 현대의 대형
          공연예술로 확장하는 프로젝트입니다. 전통적인 굿과 놀이의 정신을
          현대적 음악, 무대예술, 영상기술, 홀로그램과 결합하여 관객이 직접
          몰입하고 경험하는 새로운 공연 형식을 탐구합니다.
        </p>
        <p className="mt-8 text-sm font-semibold tracking-[0.2em] text-paper">
          2029 KOREA PREMIERE{" "}
          <span aria-hidden className="mx-1 text-brand">
            →
          </span>{" "}
          2030 INTERNATIONAL TOUR
        </p>

        {/* From Korea to Arena di Verona */}
        <article className="mt-16 grid overflow-hidden rounded-lg border border-line bg-ink-soft md:grid-cols-5">
          <div className="relative md:col-span-3">
            <div className="relative aspect-[2/1] md:aspect-auto md:h-full md:min-h-[24rem]">
              <Image
                src="/images/majigut/majigut-04.webp"
                alt="푸른 서치라이트가 밤하늘을 가르는 가운데 조명으로 빛나는 고대 원형극장 아레나의 외관 야경"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
              <span className="absolute bottom-4 left-4 bg-black/55 px-3 py-1.5 text-sm font-medium tracking-[0.15em] text-white">
                ARENA DI VERONA
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-center p-8 md:col-span-2 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
              From Korea to Italy
            </p>
            <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-paper md:text-2xl">
              고대 한국의 제의,
              <br />
              2천 년의 로마 원형극장과 만나다
            </h3>
            <p className="mt-5 text-base leading-loose text-paper-dim">
              마지굿은 처음부터 대형 아레나 공연으로 구상된 프로젝트입니다.
              새두레는 세계 초연 무대로 이탈리아의 고대 원형극장 베로나
              아레나(Arena di Verona)와 협의를 진행하며, 이탈리아의 무대예술
              전문가들과 함께 두 고대 문명이 하나의 무대 위에서 만나는 새로운
              문화적 순간을 준비하고 있습니다.
            </p>
          </div>
        </article>

        {/* 원형극장 공연 전경 */}
        <figure className="relative mt-8 aspect-[21/9] overflow-hidden rounded-lg border border-line">
          <Image
            src="/images/majigut/majigut-03.webp"
            alt="야외 원형극장 무대 위에서 수많은 출연진이 마을 장터 장면을 연기하는 야간 공연 전경"
            fill
            sizes="(min-width: 1152px) 66rem, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-4 left-4 bg-black/55 px-3 py-1.5 text-sm font-medium tracking-[0.15em] text-white">
            아레나 무대 컨셉 — 마지굿 야간 공연 전경
          </span>
        </figure>

        {/* Concept art & references */}
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {conceptArt.map((item) => (
            <figure key={item.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-ink-soft">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 마지굿의 음악 */}
        <div className="mt-16 grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <figure>
            {/* 겹쳐진 악보 — 호버 시 부채처럼 펼쳐짐 */}
            <div className="group relative mx-auto aspect-[989/1400] w-full max-w-sm py-2">
              <div className="absolute inset-0 origin-bottom overflow-hidden rounded-lg border border-line bg-white shadow-sm transition-transform duration-500 ease-out rotate-[5deg] group-hover:translate-x-5 group-hover:rotate-[13deg]">
                <Image
                  src="/images/archive/lullaby-score-04.webp"
                  alt=""
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 origin-bottom overflow-hidden rounded-lg border border-line bg-white shadow-sm transition-transform duration-500 ease-out rotate-[2.5deg] group-hover:translate-x-2 group-hover:rotate-[6.5deg]">
                <Image
                  src="/images/archive/lullaby-score-03.webp"
                  alt=""
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 origin-bottom overflow-hidden rounded-lg border border-line bg-white shadow-sm transition-transform duration-500 ease-out rotate-[-2.5deg] group-hover:-translate-x-2 group-hover:rotate-[-6.5deg]">
                <Image
                  src="/images/archive/lullaby-score-02.webp"
                  alt=""
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 origin-bottom overflow-hidden rounded-lg border border-line bg-white shadow-md transition-transform duration-500 ease-out group-hover:rotate-[-1deg]">
                <Image
                  src="/images/archive/lullaby-score-01.webp"
                  alt="탈춤 뮤지컬 마지굿 중 '천사의 자장가' 악보 첫 페이지"
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-5 text-center text-base leading-relaxed text-paper-dim">
              《마지굿》 삽입곡 &lsquo;천사의 자장가&rsquo; 악보
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">Music of Majigut</p>
            <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-paper md:text-3xl">
              악보 위에서 먼저 시작된 공연
            </h3>
            <p className="mt-6 text-base leading-loose text-paper-dim md:text-lg">
              마지굿의 음악은 작곡가 이종구 이사장의 손에서 이미 자라나고
              있습니다. 한국 전통 장단과 현대 오케스트레이션이 어우러진
              음악들이 대본과 함께 준비되어, 무대에 오를 날을 기다리고
              있습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
