import Image from "next/image";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-[#01020e] py-9 md:py-[122px]"
    >
      {/* 우주에서 본 지구 배경 — 이미지 영역을 위로 76px 확장해 광원을 올리되
          하단에 틈(검은 라인)이 생기지 않게 한다 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-[76px] bottom-0"
      >
        <Image
          src="/images/bg/earth.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-90 object-[calc(50%_-_21px)_50%] md:object-[calc(50%_-_37px)_50%]"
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
          mazigut.com
        </p>
      </div>
    </section>
  );
}
