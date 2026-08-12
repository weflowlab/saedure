"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "홈", en: "Home", href: "#top" },
  { label: "새두레의 뿌리", en: "Roots", href: "#about" },
  { label: "프로젝트", en: "Projects", href: "#projects" },
  { label: "백강만엽", en: "Baekgang", href: "#baekgang" },
  { label: "협업체계", en: "Partners", href: "#partners" },
  { label: "출판물", en: "Publications", href: "#publications" },
  { label: "문의", en: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/90 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between md:h-20">
        <a
          href="#top"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded">
            <Image
              src="/images/general/general-01.jpg"
              alt="새두레 로고"
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-bold tracking-tight text-paper">
              새<span className="text-brand">두</span>레
            </span>
            <span className="hidden text-[0.65rem] font-medium uppercase tracking-[0.22em] text-paper-faint sm:inline">
              SaeDuRe
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-baseline gap-1.5 transition-colors"
            >
              <span className="text-[0.65rem] font-semibold tracking-[0.12em] text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-base font-medium text-paper-dim transition-colors group-hover:text-paper">
                {item.label}
              </span>
              <span className="hidden text-[0.6rem] uppercase tracking-[0.16em] text-paper-faint xl:inline">
                {item.en}
              </span>
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="relative block h-3.5 w-6">
            <span
              className={`absolute left-0 top-0 block h-px w-6 bg-paper transition-transform duration-300 ${
                menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-px w-6 -translate-y-1/2 bg-paper transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 block h-px w-6 bg-paper transition-transform duration-300 ${
                menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile fullscreen overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink transition-opacity duration-300 md:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="section-shell flex flex-1 flex-col justify-center gap-2">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-line py-4 font-serif text-2xl text-paper transition-colors hover:text-brand-soft"
            >
              <span className="mr-4 text-xs font-semibold tracking-[0.28em] text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="section-shell pb-10 text-xs uppercase tracking-[0.28em] text-paper-faint">
          SaeDuRe Performing Arts
        </p>
      </div>
    </header>
  );
}
