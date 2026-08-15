import Image from "next/image";

const partners = [
  {
    number: "01",
    name: "MICHOOTHEATRE",
    korean: "극단 미추",
    tagline: "Korean Theatre, Rooted in Madang Spirit",
    tags: ["1986 창립", "연출가 손진책", "마당놀이", "마당정신"],
    paragraphs: [
      "극단 미추(劇團 美醜)는 1986년 연출가 손진책을 중심으로 창립된 한국의 대표적인 연극 단체입니다.",
      "미추는 1987년 창단공연 《지킴이》를 시작으로 전통극과 현대극, 마당놀이와 창극, 뮤지컬에 이르기까지 폭넓은 작품세계를 구축해 왔습니다. 특히 우리 고전을 바탕으로 해학과 풍자를 현대의 사회적 현실과 결합한 마당놀이의 정착과 발전에 중요한 역할을 해왔으며, 한국적 공연양식의 현대화라는 과제를 지속적으로 탐구해 왔습니다.",
      "미추의 활동은 특정한 전통양식을 그대로 재현하는 데 머물지 않았습니다. 전통극의 형식과 정신을 오늘의 현실 속에서 다시 해석하고, 현대극과 뮤지컬 등 다양한 장르와 결합하면서 '한국적인 공연이란 무엇인가'라는 질문을 지속적으로 던져왔습니다.",
      "대표적인 작품으로 《지킴이》, 《배비장전》, 《춘향전》, 《남사당의 하늘》, 《맥베드》, 《허삼관매혈기》, 《벽속의 요정》, 《열하일기만보》, 《리어왕》 등이 있으며, 국내뿐 아니라 해외에서도 한국의 공연예술을 소개해 왔습니다.",
    ],
    highlight:
      "마당은 배우와 관객이 분리된 공간이 아니라 서로 만나고 소통하는 공간이며, 과거의 전통을 고정된 형식으로 보존하는 것이 아니라 오늘의 삶 속에서 끊임없이 새로운 전통을 만들어가는 공간입니다.",
    closing: [
      "특히 미추가 발전시켜 온 마당정신은 새두레가 추구하는 새로운 공연예술과도 중요한 접점을 갖습니다. 이러한 미추의 예술적 유산은 새두레가 AI·XR 시대에 새로운 한국적 공연양식을 모색하는 데 중요한 창작적 기반이 되고 있습니다.",
      "㈜새두레는 극단 미추가 반세기에 걸쳐 축적해 온 한국적 공연예술의 경험과 창작정신을 새로운 시대의 기술과 연결하고자 합니다. 전통연희의 몸짓과 음악, 배우의 생생한 현존성이 AI·XR과 홀로그램, 실시간 3D 기술과 만나게 될 때, 한국 공연예술은 과거의 재현을 넘어 새로운 미래의 언어를 획득할 수 있다고 믿습니다.",
    ],
  },
  {
    number: "02",
    name: "EX CORPORATION",
    korean: "이엑스 (EX)",
    tagline: "Real-time XR for the Next Generation of Performance",
    tags: ["EXLINK", "Aximmetry", "Moverse AI", "RETracker", "TIPS 선정", "등록 특허 6건"],
    paragraphs: [
      "EX Corporation(이엑스)은 실시간 XR과 버추얼 프로덕션 기술을 기반으로 현실과 가상이 융합되는 새로운 콘텐츠 경험을 만들어가는 기술기업입니다.",
      "EX는 자체 개발한 통합 XR 솔루션 EXLINK를 중심으로 촬영, 트래킹, 렌더링, 미디어서버, 송출 및 현장 운영을 하나의 흐름으로 연결하고 있습니다. 이를 통해 복잡하게 분리되어 있던 XR 제작 환경을 통합하고, 실시간으로 변화하는 가상공간과 현실의 영상을 하나의 콘텐츠 안에서 구현할 수 있도록 지원합니다.",
      "또한 EX는 글로벌 XR 기술기업들과 협력하여 Aximmetry, Moverse AI, RETracker 등의 기술을 국내에 공식적으로 공급하고 있으며, 제품 도입부터 시스템 구축, 교육, 기술지원까지 XR 제작의 전 과정을 지원하고 있습니다.",
      "EX의 기술적 기반은 단순한 장비 공급에 그치지 않습니다. 실시간 렌더링, 카메라 트래킹, 마커리스 모션캡처, 버추얼 프로덕션 등의 기술을 활용하여 현실의 배우와 가상공간, 실제 무대와 디지털 공간을 실시간으로 결합하는 창작환경을 구축하는 것이 EX가 추구하는 중요한 영역입니다.",
      "2026년에는 중소벤처기업부 TIPS에 선정되어 AI 기반 XR 제작 솔루션의 고도화를 위한 연구개발을 진행하고 있으며, 현재 6건의 등록 특허와 글로벌 파트너십을 기반으로 기술개발과 사업을 확대하고 있습니다.",
    ],
    highlight:
      "AI·XR 기술을 통해 배우가 실제로 존재하는 무대와 역사적 공간, 가상세계와 상상의 세계를 하나의 시간과 공간 안에서 연결하고, 관객이 그 안으로 들어가는 새로운 공연 경험을 만드는 것이 협력의 목표입니다.",
    closing: [
      "㈜새두레에게 EX의 기술은 단순한 무대장치가 아닙니다. 특히 《백강만엽》은 이러한 예술과 기술의 융합을 실제 공연으로 구현하기 위한 대표적인 프로젝트입니다.",
    ],
  },
];

const worlds = [
  {
    name: "MICHOOTHEATRE",
    role: "Artistic Heritage",
    description: "한국 공연예술의 전통과 창작 경험",
    accent: false,
  },
  {
    name: "SAE DU RE",
    role: "Creative Direction",
    description: "역사·문화·음악·공연을 연결하는 콘텐츠 기획과 제작",
    accent: true,
  },
  {
    name: "EX CORPORATION",
    role: "Future Technology",
    description: "AI·XR·실시간 3D·버추얼 프로덕션 기술",
    accent: false,
  },
];

export default function Partnership() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      {/* XR 공연 무대 텍스처 — 흑백으로 옅게 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] select-none md:h-[34rem]"
      >
        <Image
          src="/images/bg/xr-stage.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.26] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
      </div>

      <div className="section-shell relative">
        <p className="eyebrow">Partnership &amp; Collaboration</p>
        <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          협업 체계
        </h2>
        <p className="mt-8 max-w-3xl text-base leading-loose text-paper-dim md:text-lg">
          ㈜새두레는 새로운 공연예술의 가능성을 열기 위해 예술과 기술 분야의
          전문성을 가진 파트너들과 협력하고 있습니다. 그 중심에는 한국
          공연예술의 오랜 전통과 창작 경험을 이어온 극단 미추와, 실시간 XR과
          AI 기반의 첨단 기술을 개발하고 있는 EX Corporation이 있습니다.
          ㈜새두레는 이 두 영역을 연결하여 한국의 역사와 문화, 전통예술을
          미래의 공연언어로 전환하는 새로운 창작방식을 모색하고 있습니다.
        </p>

        {/* Partner cards */}
        <div className="mt-16 space-y-12 md:mt-20">
          {partners.map((partner) => (
            <article
              key={partner.name}
              className="border border-line bg-ink-soft p-8 md:p-12"
            >
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <span className="font-serif text-sm text-paper-faint">
                  {partner.number}
                </span>
                <h3 className="font-serif text-2xl font-bold tracking-wide text-paper md:text-3xl">
                  {partner.name}
                </h3>
                <span className="text-sm text-paper-dim">{partner.korean}</span>
              </div>
              <p className="mt-3 text-sm font-medium tracking-[0.14em] text-gold md:text-base">
                {partner.tagline}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {partner.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-line px-3 py-1 text-xs tracking-wider text-paper-dim"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-x-14 gap-y-6 text-base leading-loose text-paper-dim md:grid-cols-2 md:text-lg">
                <div className="space-y-6">
                  {partner.paragraphs
                    .slice(0, Math.ceil(partner.paragraphs.length / 2))
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>
                <div className="space-y-6">
                  {partner.paragraphs
                    .slice(Math.ceil(partner.paragraphs.length / 2))
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>
              </div>

              <p className="mt-10 border-l-2 border-brand pl-6 font-serif text-lg font-bold leading-relaxed text-paper md:text-xl">
                {partner.highlight}
              </p>

              <div className="mt-8 space-y-5 text-base leading-loose text-paper-dim md:text-lg">
                {partner.closing.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </article>
          ))}

          {/* KIMANDHIM.de */}
          <article className="border border-line bg-ink-soft p-8 md:p-12">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="font-serif text-sm text-paper-faint">03</span>
              <h3 className="font-serif text-2xl font-bold tracking-wide text-paper md:text-3xl">
                KIMANDHIM.de
              </h3>
            </div>
            <p className="mt-3 text-sm font-medium tracking-[0.14em] text-gold md:text-base">
              European Network · Germany
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
              <div className="space-y-4">
                <div className="relative aspect-[21/10] overflow-hidden rounded-lg border border-line bg-ink-raise">
                  <Image
                    src="/images/Partnership/kimandhim-01.webp"
                    alt="독일 협력사 KIMANDHIM.de"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[21/10] overflow-hidden rounded-lg border border-line bg-ink-raise">
                  <Image
                    src="/images/Partnership/kimandhim-02.webp"
                    alt="KIMANDHIM.de 작업 소개"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5 text-base leading-loose text-paper-dim md:text-lg">
                <p>
                  KIMANDHIM은 독일에 기반을 둔 모션 디자인·애니메이션
                  스튜디오로, 15년 이상 영화와 TV, 브랜드 필름, 이벤트 영상과
                  프로젝션 맵핑에 이르는 폭넓은 영역에서 작업해 왔습니다.
                  Pepsi, Nivea, Amazon Music, TikTok 등 글로벌 브랜드와의 협업
                  경험을 바탕으로 유럽 시장에 대한 감각과 네트워크를 갖추고
                  있습니다.
                </p>
                <p>
                  ㈜새두레는 유럽권 홍보와 기술을 도입하기 위하여 독일의
                  KIMANDHIM회사와 협력체계를 맺고 있습니다. 《백강만엽》을
                  비롯한 새두레의 공연 콘텐츠가 유럽의 관객과 만나는 길목에서,
                  KIMANDHIM의 영상 언어가 새두레의 시각 커뮤니케이션을 함께
                  만들어갑니다.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* THREE WORLDS, ONE STAGE */}
        <div className="mt-24 md:mt-32">
          <p className="text-center font-serif text-2xl font-bold tracking-[0.12em] text-paper md:text-4xl">
            THREE WORLDS,
            <br className="md:hidden" /> ONE STAGE
          </p>
          <div
            aria-hidden
            className="mx-auto mt-6 h-px w-24 bg-brand md:mt-8"
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:mt-16 md:grid-cols-3">
            {worlds.map((world) => (
              <div
                key={world.name}
                className={`flex flex-col p-8 md:p-10 ${
                  world.accent ? "bg-ink-raise" : "bg-ink"
                }`}
              >
                <p
                  className={`font-serif text-lg font-bold tracking-[0.14em] md:text-xl ${
                    world.accent ? "text-brand-soft" : "text-paper"
                  }`}
                >
                  {world.name}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                  {world.role}
                </p>
                <p className="mt-6 text-base leading-relaxed text-paper-dim">
                  {world.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
