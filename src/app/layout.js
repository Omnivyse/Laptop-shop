import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./Header";
import TickerBar from "./TickerBar";
import Footer from "./Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LaptopShop - Powerful Laptops for Work & Gaming",
  description: "Browse powerful laptops, gaming laptops, business laptops and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col`}>
        <Header />
        <TickerBar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
