import type { Metadata } from "next";
import { Bricolage_Grotesque, Playfair_Display } from "next/font/google";
import "./globals.css";
import { birthdayConfig } from "@/data/birthdayConfig";

const bricolage = Bricolage_Grotesque({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${birthdayConfig.recipient.fullTitle} — 29 December`,
  description:
    "A handcrafted interactive 29 December birthday keepsake for Vaishnavi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${playfair.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-bg-0 text-fg selection:bg-accent/30">
        {children}
      </body>
    </html>
  );
}
