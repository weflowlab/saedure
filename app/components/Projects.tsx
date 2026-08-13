import Image from "next/image";

const textProjects = [
  {
    no: "03",
    title: "AI · XR PERFORMANCE ART",
    subtitle: "Technology Meets Performing Arts",
    period: "2027~2028",
    body: [
      "새두레는 AI와 XR, 실시간 3D, 홀로그램, 공간컴퓨팅 등의 기술을 공연예술의 새로운 창작언어로 연구하고 있습니다.",
      "기술을 단순한 무대효과로 사용하는 것이 아니라, 예술가의 상상력을 확장하고 관객의 공연 경험 자체를 변화시키는 창작도구로 활용하는 연구 프로젝트입니다.",
    ],
  },
  {
    no: "04",
    title: "KOREAN HISTORY & CULTURAL HERITAGE",
    subtitle: "From Cultural Memory to Global Content",
    period: null,
    body: [
      "새두레는 대한민국의 역사와 문화유산을 새로운 시각에서 연구하고 이를 공연, 음악, 영상, 출판 및 디지털 콘텐츠로 확장하고자 합니다.",
      "한국의 역사와 문화가 과거의 유산으로만 남는 것이 아니라, 세계인이 경험할 수 있는 미래의 문화콘텐츠가 될 수 있는 가능성을 탐구합니다.",
    ],
  },
  {
    no: "05",
    title: "INTERNATIONAL COLLABORATION",
    subtitle: "Korea · Europe · Asia",
    period: null,
    body: [
      "새두레는 국내외 예술가, 공연제작자, AI·XR 기술기업 및 문화기관과의 협업을 통해 한국의 문화콘텐츠를 세계와 연결하고자 합니다.",
      "특히 유럽과 아시아의 예술·기술 기관과 협력하여 한국의 문화적 자산과 세계의 첨단 기술이 만나는 새로운 창작 네트워크를 구축해 나가고 있습니다.",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 md:py-32">
      <div className="section-shell">
        <p className="eyebrow">History into Future</p>
        <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          역사와 문화의 기억을 미래의 예술로
        </h2>
        <p className="mt-6 whitespace-nowrap text-base leading-relaxed text-paper-dim max-md:whitespace-normal md:text-lg">
          역사와 문화의 기억을 미래의 예술로 창조하려는 ㈜새두레는 다음과 같은 프로젝트들을 구상하고 있다.
        </p>

        {/* 01 — Baekgang Manyeop */}
        <article className="mt-16 grid overflow-hidden rounded-lg border border-line bg-ink-soft md:grid-cols-2">
          <div className="relative aspect-[3/4] bg-ink-raise sm:aspect-[4/3] md:aspect-auto md:min-h-[26rem]">
            <Image
              src="/images/baekgang/baekgang-13.webp"
              alt="한복 차림의 여인과 꽃, 부채가 어우러진 민화풍 백강만엽 COMING SOON 포스터 — AI·XR 기반 대형 융복합 공연"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="font-serif text-5xl font-bold text-brand md:text-6xl">
              01
            </span>
            <h3 className="mt-5 font-serif text-2xl font-bold text-paper md:text-3xl">
              백강만엽
              <span className="ml-3 font-sans text-sm font-medium tracking-widest text-paper-dim align-middle">
                白江萬葉 · BAEKGANG MANYEOP
              </span>
            </h3>
            <p className="mt-2 text-base font-semibold tracking-wide text-gold">
              AI · XR 기반 대형 융복합 공연콘텐츠
            </p>
            <p className="mt-6 text-base leading-relaxed text-paper-dim md:text-lg">
              백강만엽은 새두레의 현재와 미래를 대표하는 프로젝트입니다. 동양
              역사에서 최초로 나타나는 전투이자 최대의 국제전이었던 백강전투를
              소재로 하여 한국의 역사·문화유산을 AI, XR, 홀로그램, 실시간 3D,
              공간컴퓨팅 등 첨단기술과 결합한 새로운 형태의 공연예술로
              구현합니다.
            </p>
            <p className="mt-4 text-base leading-relaxed text-paper-dim md:text-lg">
              단순한 역사극이나 전통문화 공연이 아니라, 역사적 서사와 첨단
              디지털 기술, 음악과 무대예술이 결합하는 미래형 공연콘텐츠를
              지향합니다.
            </p>
            <p className="mt-8 border-t border-line pt-5 text-sm font-semibold tracking-[0.2em] text-paper">
              2027 KOREA PREMIERE{" "}
              <span aria-hidden className="mx-1 text-brand">
                →
              </span>{" "}
              2028 INTERNATIONAL TOUR
            </p>
            <a
              href="#baekgang"
              className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-brand-soft transition-colors hover:text-paper"
            >
              백강만엽 자세히 보기
              <span aria-hidden>→</span>
            </a>
          </div>
        </article>

        {/* 02 — Majigut */}
        <article className="mt-8 grid overflow-hidden rounded-lg border border-line bg-ink-soft md:grid-cols-2">
          <div className="flex flex-col justify-center p-8 md:order-1 md:p-12">
            <span className="font-serif text-5xl font-bold text-brand md:text-6xl">
              02
            </span>
            <h3 className="mt-5 font-serif text-2xl font-bold text-paper md:text-3xl">
              마지굿
              <span className="ml-3 font-sans text-sm font-medium tracking-widest text-paper-dim align-middle">
                迎鼓 · MAJIGUT
              </span>
            </h3>
            <p className="mt-2 text-base font-semibold tracking-wide text-gold">
              A New Vision of Korean Ritual Performance
            </p>
            <p className="mt-6 text-base leading-relaxed text-paper-dim md:text-lg">
              마지굿은 한국 고대의 제천의례와 공동체적 놀이정신을 현대의 대형
              공연예술로 확장하는 프로젝트입니다.
            </p>
            <p className="mt-4 text-base leading-relaxed text-paper-dim md:text-lg">
              전통적인 굿과 놀이의 정신을 현대적 음악, 무대예술, 영상기술,
              홀로그램과 결합하여 관객이 직접 몰입하고 경험하는 새로운 공연
              형식을 탐구합니다.
            </p>
            <p className="mt-8 border-t border-line pt-5 text-sm font-semibold tracking-[0.2em] text-paper">
              2029 KOREA PREMIERE{" "}
              <span aria-hidden className="mx-1 text-brand">
                →
              </span>{" "}
              2030 INTERNATIONAL TOUR
            </p>
            <a
              href="#majigut"
              className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-brand-soft transition-colors hover:text-paper"
            >
              마지굿 자세히 보기
              <span aria-hidden>→</span>
            </a>
          </div>
          <div className="relative aspect-[4/3] md:order-2 md:aspect-auto md:min-h-[26rem]">
            <Image
              src="/images/majigut/majigut-01.webp"
              alt="불꽃이 이글거리는 배경 앞에서 화려한 황금 관과 갑주를 입은 여신 캐릭터가 정면을 응시하는 마지굿 컨셉아트"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </article>

        {/* 03–05 — Research & network */}
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {textProjects.map((p) => (
            <article
              key={p.no}
              className="flex flex-col rounded-lg border border-line bg-ink-soft p-8"
            >
              <span className="font-serif text-4xl font-bold text-brand">
                {p.no}
              </span>
              <h3 className="mt-5 text-base font-bold tracking-wide text-paper">
                {p.title}
              </h3>
              <p className="mt-2 text-base font-semibold text-gold">
                {p.subtitle}
              </p>
              <div className="mt-5 space-y-3">
                {p.body.map((line) => (
                  <p
                    key={line.slice(0, 24)}
                    className="text-base leading-relaxed text-paper-dim"
                  >
                    {line}
                  </p>
                ))}
              </div>
              {p.period && (
                <div className="mt-auto pt-8">
                  <p className="border-t border-line pt-5 text-sm font-semibold tracking-[0.2em] text-paper">
                    {p.period}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
