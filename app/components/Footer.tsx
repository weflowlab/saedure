import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="section-shell flex flex-col items-start gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line">
            <Image
              src="/images/general/general-01.jpg"
              alt="㈜새두레 로고"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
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
        <p className="text-xs uppercase tracking-[0.22em] text-paper-faint">
          © 2026 SaeDuRe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
