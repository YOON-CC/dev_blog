import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import MainHeader from "@/components/layout/MainHeader";
import { DarkModeProvider } from "@/context/DarkModeContext";

const inter = Inter({ subsets: ["latin"] });

const gms = localFont({
  src: "../../public/fonts/GmarketSansMedium.otf",
  display: "swap",
  variable: "--font-gms",
});

export const metadata: Metadata = {
  title: "개발자 윤찬",
  description: "윤찬(YOON-CC)의 개발노트 입니다.",
  keywords: "윤찬, YOON-CC, YOON-CC, 조윤찬",
  authors: [{ name: "윤찬", url: "https://github.com/YOON-CC" }],
  robots: "index, follow",
  openGraph: {
    title: "윤찬 - FE의 개발노트 입니다.",
    description: "윤찬(YOON-CC)의 개발노트 입니다.",
    url: "https://yoon-cc.github.io/",
    siteName: "윤찬",
    images: [
      {
        url: "https://yoon-cc.github.io/og-image.jpg",
        width: 1080,
        height: 1080,
        alt: "윤찬 - 개발노트트",
      },
    ],
    locale: "ko_KR",
    type: "article",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={gms.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="윤찬(YOON-CC)의 개발노트 입니다." />
        <meta name="keywords" content="윤찬(YOON-CC)의 개발노트 입니다." />
        <meta name="author" content="Your Name" />
        <meta property="og:title" content="윤찬(YOON-CC)의 개발노트 입니다." />
        <meta
          property="og:description"
          content="윤찬(YOON-CC)의 개발노트 입니다."
        />
        <meta property="og:url" content="https://yoon-cc.github.io/" />
        <meta property="og:site_name" content="개발자 윤찬" />
        <meta
          property="og:image"
          content="https://yoon-cc.github.io/og-image.jpg"
        />
        <meta property="og:locale" content="ko_KR" />
      </head>
      <body className="dark:bg-[#2F2F2F] font-gms">
        <script
          id="theme-provider"
          dangerouslySetInnerHTML={{
            __html: `
              const darkModeSetting = localStorage.getItem('dark-mode');
              if (darkModeSetting === 'true') {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            `,
          }}
        />
        <DarkModeProvider>
          <MainHeader />
          {children}
        </DarkModeProvider>
      </body>
    </html>
  );
}
