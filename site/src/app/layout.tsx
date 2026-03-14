import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "효밀케어 | 전국 요양시설 안내",
  description: "전국 요양원·요양병원을 한눈에. 어르신을 위한 따뜻한 돌봄 공간을 찾아드립니다.",
  keywords: "요양원, 요양병원, 효밀, 요양시설, 노인 요양, 전국 요양원",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.className} bg-[#F5F0E8] text-stone-800 min-h-screen`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
