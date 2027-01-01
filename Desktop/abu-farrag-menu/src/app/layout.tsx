import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { restaurant } from "@/data/menu";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic"], display: "swap" });
const title = `منيو ${restaurant.name} | بلبيس`;
const description = "منيو أبو فراج بالأسعار: كشري، طواجن، بيتزا، كريبات، حواوشي وحلو في بلبيس.";

export const metadata: Metadata = {
  metadataBase: new URL(restaurant.url),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", locale: "ar_EG", type: "website", siteName: restaurant.name },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body className={cairo.className}>{children}</body></html>;
}
