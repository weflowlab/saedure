import Image from "next/image";

const gallery = [
  {
    src: "/images/baekgang/baekgang-14.jpg",
    alt: "번개 치는 폭풍우 속 성난 파도 위에서 용선 함대가 사투를 벌이는 백강 해전 장면 컨셉아트",
    span: "md:col-span-4",
    aspect: "aspect-[16/9]",
    sizes: "(max-width: 768px) 100vw, 66vw",
  },
  {
    src: "/images/baekgang/baekgang-04.jpg",
    alt: "풍등이 가득한 밤하늘 아래 수백 명의 무용수가 원형으로 춤추는 대형 공연 무대 컨셉아트",
    span: "md:col-span-2",
    aspect: "aspect-[16/9] md:aspect-auto md:flex-1",
    sizes: "(max-width: 768px) 100vw, 33vw",
  },
  {
    src: "/images/baekgang/baekgang-11.jpg",
    alt: "궁궐 대전 앞마당에 도열한 문무백관과 군사들 앞에 선 백제 왕의 장엄한 조회 장면 컨셉아트",
    span: "md:col-span-2",
    aspect: "aspect-[16/9] md:aspect-auto md:flex-1",
    sizes: "(max-width: 768px) 100vw, 33vw",
  },
  {
    src: "/images/baekgang/baekgang-06.jpg",
    alt: "불타는 백제 도성 앞에서 당나라 깃발을 든 기마 장수와 피난민들이 뒤엉킨 전란 장면 컨셉아트",
    span: "md:col-span-4",
    aspect: "aspect-[16/9]",
    sizes: "(max-width: 768px) 100vw, 66vw",
  },
  {
    src: "/images/baekgang/baekgang-15.jpg",
    alt: "촛불 밝힌 궁중 연회장에서 색색의 천을 두른 무희들이 군무를 펼치는 장면 컨셉아트",
    span: "md:col-span-6",
    aspect: "aspect-[16/9] md:aspect-[21/9]",
    sizes: "(max-width: 768px) 100vw, 1152px",
  },
];

export default function Baekgang() {
  return (
    <section id="baekgang" className="border-t border-line py-24 md:py-32">
      <div className="section-shell">
        <p className="eyebrow">Baekgang Manyeop</p>
        <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          백강만엽 <span className="text-paper-dim">白江萬葉</span>
        </h2>
        <p className="mt-4 text-sm font-semibold tracking-[0.2em] text-paper-dim">
          BAEKGANG MANYEOP · 전 10막 66장
        </p>

        {/* Tagline */}
        <p className="mt-14 max-w-4xl font-serif text-2xl font-bold leading-[1.5] text-paper md:text-4xl md:leading-[1.45]">
          1,400년 전, 사라진 줄 알았던
          <br />
          백제의 노래가 다시 시작된다.
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-gold md:text-lg">
          역사와 예술, 인간과 기술이 만나는 새로운 공연 문법
          <span className="mt-1 block text-sm tracking-wide text-paper-dim">
            A New Korean Performance Language of History, Art &amp; Technology
          </span>
        </p>

        {/* When / Where */}
        <dl className="mt-12 flex max-w-2xl flex-col gap-6 border-y border-line py-6 sm:flex-row sm:gap-16">
          <div className="flex items-baseline gap-4">
            <dt className="text-sm font-semibold tracking-[0.3em] text-brand-soft">
              때
            </dt>
            <dd className="font-serif text-lg text-paper">662–663년</dd>
          </div>
          <div className="flex items-baseline gap-4">
            <dt className="text-sm font-semibold tracking-[0.3em] text-brand-soft">
              장소
            </dt>
            <dd className="font-serif text-lg text-paper">
              백제를 중심으로 한 한·중·일
            </dd>
          </div>
        </dl>

        {/* Story */}
        <div className="mt-16 grid gap-x-16 gap-y-8 md:grid-cols-2">
          <div className="space-y-6 text-base leading-[1.9] text-paper-dim md:text-lg">
            <p>
              660년, 사비성이 함락되면서 백제는 역사 속으로 사라진 듯 보인다.
              그러나 나라가 무너졌다고 백제의 정신까지 사라진 것은 아니었다.
              귀실복신을 비롯한 백제부흥군은 무너진 나라를 다시 일으키기 위해
              싸움을 이어갔고, 백성들의 가슴에도 꺼지지 않는 부흥의 불씨가 남아
              있었다.
            </p>
            <p className="font-serif text-lg font-bold text-paper">
              《백강만엽(白江萬葉)》은 바로 그 순간에서 시작된다.
            </p>
            <p>
              백제의 땅에서는 만담이와 탈춤패가 절망에 빠진 백성과 병사들에게
              웃음과 노래를 전하며 새로운 용기를 일깨운다. 왜국에서는 백제
              왕실의 혈통을 이은 부여풍을 새로운 어라하로 세우기 위한 움직임이
              시작되고, 마침내 부여풍과 5천 명의 원군이 거센 풍랑을 헤치며
              현해탄을 건넌다.
            </p>
            <p>
              이 장대한 항해가 《백강만엽》의 첫 번째 거대한 XR 시퀀스로
              펼쳐진다. 바다 위를 가르는 수많은 전선과 거대한 파도, 폭풍과 어둠
              속에서 움직이는 병사들. 현실의 무대 위에 펼쳐지는 AI·XR 영상과
              홀로그램은 1,400년 전의 바다를 오늘의 관객 앞에 다시 불러낸다.
            </p>
          </div>
          <div className="space-y-6 text-base leading-[1.9] text-paper-dim md:text-lg">
            <p>
              백제에 도착한 뒤, 세 사람의 운명은 서로 얽히기 시작한다. 아사미는
              젊은 장수 사타융을 사랑하게 되고, 사타융은 사랑과 충성 사이에서
              갈등한다. 유엽은 왕비로서 자신의 사랑과 정치적 책임, 개인의 운명과
              나라의 운명 사이에서 선택해야 한다. 세 사람의 서로 다른 사랑과
              신념은 거대한 전쟁 속에서 충돌하고, 역사의 거대한 흐름은 그들의
              개인적 운명을 비껴가지 않는다.
            </p>
            <p>
              그리고 마침내 주류성. 백제 왕통의 부활을 알리는 역사적인 의식이
              거행된다. 무대 위에는 장대한 음악이 울려 퍼지고, 현실과 가상의
              경계가 무너진다. 배우와 홀로그램이 하나의 공간에서 만나고, 한국
              전통예술과 AI·XR 기술이 하나의 언어로 융합된다.
            </p>
            <p className="font-serif text-lg font-bold leading-[1.7] text-paper">
              관객은 더 이상 객석에서 과거를 바라보는 사람이 아니다. 1,400년의
              시간을 건너 백제의 역사 속으로 들어가는 한 사람의 동행자가 된다.
            </p>
            <p>
              《백강만엽》은 백제부흥운동이라는 역사적 사건을 단순히 재현하는
              공연이 아니다. 인간의 몸과 전통예술, 음악과 무대, AI·XR과 실시간
              3D 기술이 하나의 서사 안에서 만나 역사를 현재의 감각으로 경험하게
              하는 새로운 공연양식이다.
            </p>
          </div>
        </div>

        {/* Concept art gallery — asymmetric grid */}
        <div className="mt-20 grid gap-4 md:grid-cols-6">
          {gallery.map((item) => (
            <figure key={item.src} className={`flex flex-col ${item.span}`}>
              <div
                className={`relative overflow-hidden rounded-lg border border-line ${item.aspect}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={item.sizes}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                {item.alt}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Manyeop — closing quote */}
        <blockquote className="mx-auto mt-24 max-w-3xl border-l-2 border-brand pl-8 md:pl-12">
          <p className="font-serif text-xl font-bold leading-[1.7] text-paper md:text-2xl">
            그리고 그 중심에 있는 ‘만엽(萬葉)’은
            <br />
            ‘만 가지의 노래’를 뜻한다.
          </p>
          <p className="mt-6 text-base leading-[1.9] text-paper-dim">
            수많은 사람의 목소리와 기억, 역사와 문화가 하나의 무대 위에서 만나
            새로운 노래가 되는 것. 《백강만엽》은 1,400여 년의 시간을 넘어
            백제의 문화와 정신을 오늘과 미래로 이어가는 AI·XR 시대의 새로운
            한국적 공연양식이다.
          </p>
        </blockquote>
      </div>
    </section>
  );
}
