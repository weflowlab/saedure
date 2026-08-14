import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="section-shell flex flex-col items-start gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="flex items-center gap-4">
          <Image
            src="/images/general/logo.webp"
            alt="㈜새두레 로고"
            width={400}
            height={556}
            className="h-14 w-auto shrink-0"
          />
          <div>
            <p className="font-serif text-lg font-bold text-paper">
              ㈜새두레{" "}
              <span className="font-sans text-sm font-normal text-paper-faint">
                · SaeDuRe Performing Arts
              </span>
            </p>
            <a
              href="https://saedure.com"
              className="text-base text-paper-dim transition-colors hover:text-brand"
            >
              saedure.com
            </a>
          </div>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="text-xs uppercase tracking-[0.22em] text-paper-faint">
            © 2026 SaeDuRe. All rights reserved.
          </p>
          <a
            href="https://weflowlab.kr/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 transition-colors hover:border-brand"
          >
            <span className="text-xs text-paper-faint transition-colors group-hover:text-brand">
              홈페이지 제작
            </span>
            <span className="text-xs font-semibold tracking-[0.14em] text-paper-dim transition-colors group-hover:text-brand">
              WEFLOW
            </span>
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-paper-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <path d="M15 3h6v6" />
              <path d="M10 14L21 3" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
