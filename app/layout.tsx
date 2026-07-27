import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { Footer, Header } from "../components/site-chrome";

export const metadata: Metadata = {
  title: { default: "Bi Diary — Paper goods for thoughtful days", template: "%s · Bi Diary" },
  description: "Giấy note, sổ tay, thiệp handmade và những món đồ giấy dành cho những ngày thật dịu dàng.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="site"><Header />{children}<Footer /></div>
        </ThemeProvider>
      </body>
    </html>
  );
}
