import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/noto-serif-kr";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fdfbf7",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mazigut.com"),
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
  verification: {
    google: "urbAT-36-3exYxBFBNlQuQv1Q1lYqd22SgBgVagcNXw",
    other: {
      "naver-site-verification": "d5a90e396b127f484b214d751703938c7e130f7a",
    },
  },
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
