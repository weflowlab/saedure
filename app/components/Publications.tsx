import Image from "next/image";
import { Fragment } from "react";

const featuredBook = {
  title: "SOUNDING KOREA",
  subtitle: "Music, Culture, and the Making of a Nation",
  label: "스위스 출판 예정",
  author: "Prof. Zong-gu Yi",
  description:
    "한국의 선사시대로부터 시작하여 근·현대 속의 전통음악과 민속문화, 공연예술과 대중문화, 그리고 K문화와 미래음악까지 한국인이 축적해 온 문화적 기억을 지속적으로 탐구한 영어책입니다.",
  cover: {
    src: "/images/books/books-06.webp",
    alt: "태극 문양이 있는 노란 표지의 영문 저서 'Sounding Korea: Music, Culture, and the Making of a Nation' 실물 책 사진",
  },
};

type Book = {
  title: string;
  year: string;
  description: string;
  cover: { src: string; alt: string } | null;
};

const books: Book[] = [
  {
    title: "『아무도 말하지 않은 백제 그리고 음악』",
    year: "2016 간행",
    description:
      "백제의 역사와 문화, 그리고 그동안 충분히 조명되지 않았던 백제 음악의 실체를 탐구한 연구서. 이 책은 백제의 음악문화가 중국과 일본을 비롯한 동아시아 문화교류 속에서 어떠한 역할을 했는지를 살피며, 한국 고대음악사의 새로운 시각을 제시합니다.",
    cover: {
      src: "/images/books/books-07.webp",
      alt: "자개 장식이 새겨진 백제 전통 현악기 사진이 담긴 『아무도 말하지 않은 백제 그리고 음악』 책 표지",
    },
  },
  {
    title: "『산업혁명의 흐름과 음악의 힘』",
    year: "2023 간행",
    description:
      "산업혁명 이후 사회와 기술의 변화가 음악과 예술의 창작환경을 어떻게 변화시켜 왔는지를 살펴본 연구. 기술의 발전이 예술을 단순히 변화시키는 외부적 요인이 아니라, 새로운 예술형식과 창작방식을 만들어내는 중요한 동력이 될 수 있음을 탐구합니다. 이러한 관점은 오늘날 AI·XR과 공연예술의 융합을 바라보는 새두레의 철학과도 연결됩니다.",
    cover: {
      src: "/images/books/books-08.webp",
      alt: "베이지 바탕에 붉은 추상 그래픽이 그려진 『산업혁명의 흐름과 음악의 힘』 책 표지, 한양대학교 출판부",
    },
  },
];

const archive = [
  {
    title: "『순백의 선율 속에』",
    note: "민족음악 선구자 채동선 일대기",
    cover: {
      src: "/images/books/books-01.webp",
      alt: "청록색 악보 배경과 호수의 일몰 사진이 담긴 『순백의 선율 속에』 책 표지",
    },
  },
  {
    title: "『옴니아르스 Omnia Ars』",
    note: "음악통합이론서 (공동 집필)",
    cover: {
      src: "/images/books/books-02.webp",
      alt: "피아노 현 위에 서예풍 악보 그래픽이 얹힌 『옴니아르스』 제1권 표지",
    },
  },
  {
    title: "『20세기 시대정신과 현대음악』",
    note: "한양대학교 출판부",
    cover: {
      src: "/images/books/books-03.webp",
      alt: "노란 바탕에 빨강·파랑·노랑 줄무늬 추상 그래픽의 『20세기 시대정신과 현대음악』 책 표지",
    },
  },
  {
    title: "『악기 백과』",
    note: "국악기·서양 악기 종합 이론서",
    cover: {
      src: "/images/books/books-04.webp",
      alt: "국악기와 서양 악기를 사전식으로 엮은 『악기 백과』 연노랑 표지",
    },
  },
  {
    title: "『음악의 형식』",
    note: "Formenlehre der Musik (번역)",
    cover: {
      src: "/images/books/books-05.webp",
      alt: "청록 바탕에 음파 모양 그래픽이 그려진 『음악의 형식』 책 표지",
    },
  },
];

const flow = ["연구", "해석", "창작", "공연", "글로벌 콘텐츠"];

export default function Publications() {
  return (
    <section
      id="publications"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      {/* 전통 악기·인물 실루엣 버스트 장식 (흰 배경은 multiply로 크림에 녹아듦) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-14 top-6 w-[15rem] mix-blend-multiply opacity-70 md:-right-24 md:top-10 md:w-[30rem]"
      >
        <Image
          src="/images/bg/burst.webp"
          alt=""
          width={794}
          height={595}
          className="h-auto w-full"
        />
      </div>

      <div className="section-shell relative">
        <p className="eyebrow">Publications</p>
        <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          출판물
        </h2>
        <p className="mt-4 text-sm font-medium tracking-[0.2em] text-gold md:text-base">
          Research · Books · Cultural Archives
        </p>

        <div className="mt-10 max-w-3xl space-y-6 text-base leading-loose text-paper-dim md:text-lg">
          <p>
            새두레는 공연을 만드는 것에 그치지 않습니다. 한국의 역사와 문화,
            전통음악과 예술에 대한 연구와 기록을 바탕으로 새로운 문화콘텐츠의
            가능성을 탐구합니다.
          </p>
          <p>
            특히 ㈜새두레 이사장 이종구 교수는 작곡가이자 음악학자, 교육자로서
            오랜 기간 한국의 역사와 전통문화, 음악에 관한 연구와 저술을
            이어왔습니다. 이러한 연구는 새두레가 역사적 소재를 공연예술로
            발전시키고, 전통문화와 첨단기술을 결합한 새로운 콘텐츠를 창조하는
            데 중요한 지적·문화적 기반이 되고 있습니다.
          </p>
        </div>

        {/* Selected publications */}
        <p className="mt-20 text-xs font-semibold uppercase tracking-[0.28em] text-paper-faint md:mt-24">
          Selected Publications
        </p>

        {/* Featured: SOUNDING KOREA */}
        <article className="mt-8 grid overflow-hidden border border-line bg-ink-soft md:grid-cols-2">
          <div className="relative aspect-[3/4] md:aspect-auto md:min-h-full">
            <Image
              src={featuredBook.cover.src}
              alt={featuredBook.cover.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h3 className="font-serif text-2xl font-bold leading-snug text-paper md:text-4xl">
                {featuredBook.title}
              </h3>
              <span className="text-sm font-semibold tracking-[0.14em] text-brand md:text-base">
                {featuredBook.label}
              </span>
            </div>
            <p className="mt-3 font-serif text-base italic text-paper-dim md:text-lg">
              {featuredBook.subtitle}
            </p>
            <p className="mt-5 text-sm font-semibold tracking-[0.12em] text-gold md:text-base">
              {featuredBook.author}
            </p>
            <p className="mt-6 text-base leading-loose text-paper-dim md:text-lg">
              {featuredBook.description}
            </p>
          </div>
        </article>

        {/* Other publications */}
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
          {books.map((book) => (
            <article key={book.title} className="flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden border border-line bg-ink-soft">
                {book.cover ? (
                  <Image
                    src={book.cover.src}
                    alt={book.cover.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-8">
                    <span aria-hidden className="h-px w-10 bg-brand" />
                    <p className="font-serif text-xl font-bold leading-relaxed text-paper md:text-2xl">
                      산업혁명의
                      <br />
                      흐름과
                      <br />
                      음악의 힘
                    </p>
                    <p className="text-xs tracking-[0.2em] text-paper-faint">
                      2023
                    </p>
                  </div>
                )}
              </div>
              <h3 className="mt-6 font-serif text-lg font-bold leading-snug text-paper md:text-xl">
                {book.title}
              </h3>
              <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-gold">
                {book.year}
              </p>
              <p className="mt-4 text-base leading-loose text-paper-dim">
                {book.description}
              </p>
            </article>
          ))}
        </div>

        {/* Archive: 그 외 저서들 */}
        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-3 md:mt-20 lg:grid-cols-5">
          {archive.map((book) => (
            <figure key={book.title}>
              <div className="relative aspect-[3/4] overflow-hidden border border-line bg-ink-soft">
                <Image
                  src={book.cover.src}
                  alt={book.cover.alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <p className="min-h-[2.7em] font-serif text-base font-bold leading-snug text-paper">
                  {book.title}
                </p>
                <p className="mt-1 text-sm text-paper-dim">{book.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-14 whitespace-nowrap text-base leading-loose text-paper-dim max-md:whitespace-normal md:text-lg">
          이러한 연구의 결과는 책과 논문에 머무르지 않고 공연, 음악, 영상, XR 콘텐츠 등 새로운 형태의 문화콘텐츠로 확장되고 있습니다.
        </p>

        {/* From research to performance */}
        <div className="mt-20 border border-line bg-ink-soft p-8 md:mt-24 md:p-12">
          <p className="text-center font-serif text-xl font-bold tracking-[0.1em] text-paper md:text-2xl">
            FROM RESEARCH TO PERFORMANCE
          </p>

          <ol className="mt-10 flex flex-row flex-wrap items-center justify-center gap-2 md:gap-5">
            {flow.map((step, i) => (
              <Fragment key={step}>
                <li className="flex items-center gap-2 md:gap-5">
                  <span
                    className={`whitespace-nowrap border px-2.5 py-2 font-serif text-base font-bold md:px-5 md:py-3 md:text-lg ${
                      i === flow.length - 1
                        ? "border-brand text-brand-soft"
                        : "border-line-strong text-paper"
                    }`}
                  >
                    {step}
                  </span>
                  {i < flow.length - 1 ? (
                    <span aria-hidden className="text-paper-faint">
                      →
                    </span>
                  ) : null}
                </li>
                {/* 모바일: 창작 다음에서 강제 줄바꿈 → 위 3개, 아래 2개 */}
                {i === 2 ? (
                  <li aria-hidden className="basis-full md:hidden" />
                ) : null}
              </Fragment>
            ))}
          </ol>

          <p className="mx-auto mt-10 max-w-5xl text-center text-base leading-loose text-paper-dim md:text-lg">
            새두레에게 연구와 공연은 서로 다른 영역이 아닙니다. 역사와 문화를
            연구하고, 그 안에서 새로운 의미를 발견하고,{" "}
            <br className="hidden lg:block" />
            이를 예술적으로 해석하여, 공연과 디지털 콘텐츠로 창조하고,
            궁극적으로 세계와{" "}
            <br className="hidden lg:block" />
            공유할 수 있는 문화콘텐츠로 발전시키는 것, 이것이 새두레가 지향하는
            문화콘텐츠 창작의 순환구조입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
