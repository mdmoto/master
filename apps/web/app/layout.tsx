import type { Metadata } from "next";
import "./globals.css";

const geistSans = { variable: "font-sans" };
const geistMono = { variable: "font-mono" };

export const metadata: Metadata = {
  title: "Thailand Digital Market Twin | 硕士开题研究原型系统",
  description:
    "基于泰国国家统计局（NSO）77府宏观普查数据、多项式离散选择模型（MNL）与蒙特卡洛模拟的合成消费人群研究原型。",
  keywords: [
    "Thailand Market Twin",
    "Multinomial Logit",
    "Synthetic Population",
    "NSO Thailand",
    "Master Thesis Proposal",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-base text-neutral-100 transition-colors duration-300 font-sans">
        {children}
      </body>
    </html>
  );
}
