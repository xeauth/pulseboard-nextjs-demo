import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Pulseboard — Workspace Analytics",
  description: "Next.js App Router demo secured with XeAuth",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-[#080808] text-[#E0E0E0] font-[family-name:var(--font-poppins)] antialiased min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
