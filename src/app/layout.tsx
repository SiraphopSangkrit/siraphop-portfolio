import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@fontsource-variable/anuphan";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { parseLocale, parseTheme } from "@/lib/i18n";
import { LocaleThemeProvider } from "@/components/providers/LocaleThemeProvider";

export const metadata: Metadata = {
  title: "สิรภพ สังข์กฤต — Software Developer",
  description:
    "พอร์ตโฟลิโอของ สิรภพ สังข์กฤต (Siraphop Sangkrit) — Software Developer ผู้เชี่ยวชาญการออกแบบและพัฒนาเว็บแอปพลิเคชันแบบ Full-stack",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get("portfolio_locale")?.value);
  const theme = parseTheme(cookieStore.get("portfolio_theme")?.value);

  return (
    <html
      lang={locale}
      className={`${theme === "dark" ? "dark" : ""} ${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <LocaleThemeProvider initialLocale={locale} initialTheme={theme}>
          {children}
        </LocaleThemeProvider>
      </body>
    </html>
  );
}
