export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-28 md:py-40">
      <div className="section-shell text-center">
        <p className="eyebrow justify-center">Contact</p>
        <h2 className="mt-4 font-serif text-4xl font-bold md:text-6xl">
          문의하기
        </h2>

        <p className="mx-auto mt-10 max-w-2xl font-serif text-xl font-bold leading-relaxed text-paper md:mt-12 md:text-3xl">
          History into Future
          <br />
          <span className="text-paper-dim">
            역사와 문화의 기억을 미래의 예술로
          </span>
        </p>

        <a
          href="mailto:yizonggu@naver.com"
          className="mt-14 inline-block border border-brand bg-brand px-10 py-4 text-base font-semibold tracking-[0.2em] text-white transition-colors hover:bg-transparent hover:text-brand-soft md:mt-16 md:px-14 md:py-5 md:text-lg"
        >
          이메일 문의
        </a>

        <p className="mt-6 text-base tracking-[0.08em] text-paper-dim md:text-lg">
          yizonggu@naver.com
        </p>

        <p className="mt-10 text-sm tracking-[0.24em] text-paper-faint">
          saedure.com
        </p>
      </div>
    </section>
  );
}
