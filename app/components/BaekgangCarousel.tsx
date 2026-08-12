"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const slides = [
  {
    src: "/images/baekgang/baekgang-03.webp",
    alt: "달밤 바다 위 황금 보주와 봉황을 향해 기원하는 사람들과 하늘의 신령들이 어우러진 제의 장면 컨셉아트",
    caption: "달밤의 제의 — 하늘에 올리는 기원",
  },
  {
    src: "/images/baekgang/baekgang-04.webp",
    alt: "풍등이 가득한 밤하늘 아래 수백 명의 무용수가 원형으로 춤추는 대형 공연 무대 컨셉아트",
    caption: "풍등의 밤 — 수백 명의 군무",
  },
  {
    src: "/images/baekgang/baekgang-05.webp",
    alt: "벚꽃잎이 흩날리는 궁궐에서 열리는 백제 왕실 혼례식 장면 컨셉아트",
    caption: "왕실의 혼례 — 벚꽃 흩날리는 궁궐",
  },
  {
    src: "/images/baekgang/baekgang-06.webp",
    alt: "불타는 백제 도성 앞에서 당나라 깃발을 든 기마 장수와 피난민들이 뒤엉킨 전란 장면 컨셉아트",
    caption: "사비성 함락 — 전란의 소용돌이",
  },
  {
    src: "/images/baekgang/baekgang-07.webp",
    alt: "꽃이 만발한 봄 언덕길을 거니는 한복 차림 여인들과 갑옷 입은 무사의 평화로운 장면 컨셉아트",
    caption: "봄 언덕 — 평화롭던 백제의 나날",
  },
  {
    src: "/images/baekgang/baekgang-08.webp",
    alt: "연꽃등이 뜬 연못가 누각에서 거울과 장신구를 보며 담소하는 궁중 여인들의 정경 컨셉아트",
    caption: "연못가 누각 — 궁중 여인들의 정경",
  },
  {
    src: "/images/baekgang/baekgang-09.webp",
    alt: "보름달 아래 벚꽃나무와 등불 곁에서 서로를 바라보는 연인의 낭만적인 장면 컨셉아트",
    caption: "보름달 아래 — 사랑과 신념",
  },
  {
    src: "/images/baekgang/baekgang-10.webp",
    alt: "달밤 꽃밭에서 다과상을 사이에 두고 마주 앉은 귀족 연인과 시녀들의 연회 장면 컨셉아트",
    caption: "달밤의 다과 — 꽃밭의 연회",
  },
  {
    src: "/images/baekgang/baekgang-11.webp",
    alt: "궁궐 대전 앞마당에 도열한 문무백관과 군사들 앞에 선 백제 왕의 장엄한 조회 장면 컨셉아트",
    caption: "백제 왕궁의 조회 — 장엄한 의식",
  },
  {
    src: "/images/baekgang/baekgang-12.webp",
    alt: "꽃잎이 흩날리는 하늘 아래 백제 깃발과 보라색 어가에 둘러싸인 왕의 즉위식 장면 컨셉아트",
    caption: "즉위식 — 백제 왕통의 부활",
  },
  {
    src: "/images/baekgang/baekgang-14.webp",
    alt: "번개 치는 폭풍우 속 성난 파도 위에서 용선 함대가 사투를 벌이는 백강 해전 장면 컨셉아트",
    caption: "폭풍의 백강 해전 — 거대한 XR 시퀀스",
  },
  {
    src: "/images/baekgang/baekgang-15.webp",
    alt: "촛불 밝힌 궁중 연회장에서 색색의 천을 두른 무희들이 군무를 펼치는 장면 컨셉아트",
    caption: "궁중 연회 — 백제의 악(樂)과 무(舞)",
  },
];

const THUMB_GAP = 12; // gap-3
const N = slides.length;
const mod = (v: number) => ((v % N) + N) % N;

export default function BaekgangCarousel() {
  // vIndex: 방향을 기억하는 가상 인덱스 (12→1도 +1로 이어짐)
  const [vIndex, setVIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [stripWidth, setStripWidth] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const index = mod(vIndex);
  const current = slides[index];
  const go = (delta: number) => {
    setAnimate(true);
    setVIndex((v) => v + delta);
  };

  // 스트립 폭 측정 (첫 페인트 전 + 리사이즈 대응)
  useLayoutEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const measure = () => setStripWidth(strip.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // 복제 구간으로 넘어갔으면, 이동이 끝난 뒤 애니메이션 없이 원위치로 스냅
  useEffect(() => {
    if (vIndex >= 0 && vIndex < N) return;
    const timer = setTimeout(() => {
      setAnimate(false);
      setVIndex(mod(vIndex));
    }, 520);
    return () => clearTimeout(timer);
  }, [vIndex]);

  // 한 줄에 6개(모바일 3개), 현재 썸네일이 항상 정중앙 (앞뒤로 한 벌씩 복제해 무한루프)
  const visible = stripWidth > 0 && stripWidth < 560 ? 3 : 6;
  const thumbWidth = (stripWidth - (visible - 1) * THUMB_GAP) / visible;
  const stripOffset =
    stripWidth / 2 - ((vIndex + N) * (thumbWidth + THUMB_GAP) + thumbWidth / 2);
  const positions = Array.from({ length: 3 * N }, (_, i) => i - N);

  return (
    <div className="mt-20">
      {/* Stage + arrows (데스크톱은 사진 밖 여백, 모바일은 사진 위) */}
      <div className="relative md:px-24">
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-line">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(min-width: 1152px) 66rem, 100vw"
            className="object-cover"
          />

          {/* Counter */}
          <span className="absolute bottom-4 right-4 rounded bg-black/55 px-3 py-1 text-sm font-medium tracking-[0.15em] text-white">
            {index + 1} / {slides.length}
          </span>
        </div>

        {/* Prev / Next — 원 배경 없는 겹화살표, 투명도 파동 */}
        <button
          type="button"
          aria-label="이전 사진"
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] transition-colors md:left-2 md:text-brand md:drop-shadow-none md:hover:text-brand-soft"
        >
          <svg
            viewBox="0 0 32 24"
            className="h-8 w-10 md:h-10 md:w-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M15 5l-7 7 7 7"
              className="[animation:chevron-wave_2s_ease-in-out_0.3s_infinite]"
            />
            <path
              d="M24 5l-7 7 7 7"
              className="[animation:chevron-wave_2s_ease-in-out_infinite]"
            />
          </svg>
        </button>
        <button
          type="button"
          aria-label="다음 사진"
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] transition-colors md:right-2 md:text-brand md:drop-shadow-none md:hover:text-brand-soft"
        >
          <svg
            viewBox="0 0 32 24"
            className="h-8 w-10 md:h-10 md:w-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M8 5l7 7-7 7"
              className="[animation:chevron-wave_2s_ease-in-out_infinite]"
            />
            <path
              d="M17 5l7 7-7 7"
              className="[animation:chevron-wave_2s_ease-in-out_0.3s_infinite]"
            />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-center text-base leading-relaxed text-paper-dim md:text-lg">
        {current.caption}
      </p>

      {/* Thumbnails — 한 줄에 6개, 현재 썸네일이 항상 가운데, 무한루프 */}
      <div ref={stripRef} className="mt-6 overflow-hidden py-2">
        <div
          className={`flex gap-3 ${
            animate ? "transition-transform duration-500 ease-out" : ""
          }`}
          style={{ transform: `translateX(${stripOffset}px)` }}
        >
          {positions.map((p) => {
            const slide = slides[mod(p)];
            const active = mod(p) === index;
            return (
              <button
                key={p}
                type="button"
                aria-label={`${mod(p) + 1}번째 사진 보기: ${slide.caption}`}
                aria-current={active}
                onClick={() => {
                  setAnimate(true);
                  setVIndex(p);
                }}
                style={
                  thumbWidth > 0
                    ? { width: thumbWidth, height: (thumbWidth * 2) / 3 }
                    : undefined
                }
                className={`relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-md transition-all ${
                  active
                    ? "ring-2 ring-brand ring-offset-2 ring-offset-ink"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
