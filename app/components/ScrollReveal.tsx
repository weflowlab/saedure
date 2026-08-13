"use client";

import { useEffect } from "react";

/** 스크롤 시 섹션 콘텐츠가 아래에서 떠오르며 나타나는 전역 리빌 효과.
 *  JS가 없거나 관찰 실패 시에는 클래스가 붙지 않아 콘텐츠가 그대로 보인다. */
export default function ScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      "main section .section-shell, main section figure"
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
