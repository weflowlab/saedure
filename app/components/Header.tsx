"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "홈", en: "HOME" },
  { label: "새두레의 뿌리", en: "ABOUT SAEDURE" },
  { label: "프로젝트", en: "PROJECTS" },
  { label: "백강만엽", en: "BAEKGANG MANYEOP" },
  { label: "협업체계", en: "PARTNERSHIP" },
  { label: "출판물", en: "PUBLICATIONS" },
  { label: "문의", en: "CONTACT" },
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

  // 새로고침 시 항상 맨 위에서 시작 (#baekgang 같은 해시가 남아 있으면 제거)
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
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
        <button
          type="button"
          aria-label="페이지 맨 위로"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex cursor-pointer items-center gap-3"
        >
          <Image
            src="/images/general/logo.webp"
            alt="새두레 로고"
            width={400}
            height={556}
            className="h-10 w-auto shrink-0"
          />
          <span className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-bold tracking-tight text-brand">
              새두레
            </span>
            <span className="hidden text-[0.65rem] font-medium uppercase tracking-[0.22em] text-paper-faint sm:inline">
              SaeDuRe
            </span>
          </span>
        </button>

        {/* Desktop nav (표시용, 클릭 이동 없음) */}
        <nav className="hidden flex-nowrap items-center gap-6 md:flex lg:gap-8">
          {NAV_ITEMS.map((item, index) => (
            <span
              key={item.label}
              className="flex flex-col items-center gap-0.5 whitespace-nowrap"
            >
              <span className="flex items-baseline gap-1.5">
                <span className="text-[0.65rem] font-semibold tracking-[0.12em] text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-medium text-paper-dim">
                  {item.label}
                </span>
              </span>
              <span className="text-[0.6rem] font-medium uppercase tracking-[0.14em] text-paper-faint">
                {item.en}
              </span>
            </span>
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

      {/* Mobile fullscreen overlay (표시용, 클릭 이동 없음) */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink transition-opacity duration-300 md:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="section-shell flex flex-1 flex-col justify-center gap-2">
          {NAV_ITEMS.map((item, index) => (
            <span
              key={item.label}
              className="border-b border-line py-4 font-serif text-2xl text-paper"
            >
              <span className="mr-4 text-xs font-semibold tracking-[0.28em] text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
              <span className="ml-3 text-xs uppercase tracking-[0.14em] text-paper-faint">
                {item.en}
              </span>
            </span>
          ))}
        </nav>
        <p className="section-shell pb-10 text-xs uppercase tracking-[0.28em] text-paper-faint">
          SaeDuRe Performing Arts
        </p>
      </div>
    </header>
  );
}
