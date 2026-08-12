import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/noto-serif-kr";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fdfbf7",
};

export const metadata: Metadata = {
  title: "새두레 SaeDuRe | History into Future",
  description:
    "㈜새두레는 한국의 역사와 문화유산을 AI·XR 등 첨단기술과 결합해 미래의 공연예술로 창조하는 문화기업입니다. 백강만엽, 마지굿 등 융복합 공연콘텐츠를 만듭니다.",
  keywords: [
    "새두레",
    "SaeDuRe",
    "백강만엽",
    "마지굿",
    "AI XR 공연",
    "융복합 공연예술",
  ],
  openGraph: {
    title: "새두레 SaeDuRe | History into Future",
    description:
      "역사와 문화의 기억을 미래의 예술로 — AI·XR 융복합 공연예술 기업 새두레",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
