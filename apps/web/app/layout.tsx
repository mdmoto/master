import type { Metadata } from "next";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";

const geistSans = { variable: "font-sans" };
const geistMono = { variable: "font-mono" };

export const metadata: Metadata = {
  title: "Thailand Digital Market Twin | Master's Thesis Research Prototype",
  description:
    "Synthetic consumer population and Multinomial Logit (MNL) discrete-choice simulation calibrated with Thailand NSO 77-province macro statistics.",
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-base text-neutral-100 transition-colors duration-300 font-sans">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
