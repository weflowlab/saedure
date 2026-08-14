import Image from "next/image";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-[#01020e] py-28 md:py-40"
    >
      {/* 우주에서 본 지구 배경 — 일출 광원이 섹션 가운데 오도록 */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/images/bg/earth.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-90"
          style={{ objectPosition: "calc(50% - 38px) calc(50% - 38px)" }}
        />
        {/* 글자 가독성용 어두운 그라데이션 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/30" />
      </div>

      <div className="section-shell relative z-10 text-center">
        <p className="eyebrow justify-center">Contact</p>
        <h2 className="mt-4 font-serif text-4xl font-bold text-white md:text-6xl">
          문의하기
        </h2>

        <p className="mx-auto mt-10 max-w-2xl font-serif text-xl font-bold leading-relaxed text-white md:mt-12 md:text-3xl">
          History into Future
          <br />
          <span className="text-white/70">
            역사와 문화의 기억을 미래의 예술로
          </span>
        </p>

        <a
          href="mailto:mazigut@gmail.com"
          className="mt-14 inline-block border border-brand bg-brand px-10 py-4 text-base font-semibold tracking-[0.2em] text-white transition-colors hover:bg-transparent hover:border-white hover:text-white md:mt-16 md:px-14 md:py-5 md:text-lg"
        >
          이메일 문의
        </a>

        <p className="mt-10 text-sm tracking-[0.24em] text-white/60">
          saedure.com
        </p>
      </div>
    </section>
  );
}
