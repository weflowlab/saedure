import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/noto-serif-kr";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fdfbf7",
};

export const metadata: Metadata = {
  // TODO: saedure.com 도메인 등록·연결 후 https://saedure.com 으로 변경
  metadataBase: new URL("https://saedure.vercel.app"),
  title: "새두레 SAE DU RE",
  description: "History into Future — 역사와 문화의 기억을 미래의 예술로",
  keywords: [
    "새두레",
    "SaeDuRe",
    "백강만엽",
    "마지굿",
    "AI XR 공연",
    "융복합 공연예술",
  ],
  openGraph: {
    title: "새두레 SAE DU RE",
    description: "History into Future — 역사와 문화의 기억을 미래의 예술로",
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
