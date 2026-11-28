import "./globals.css";
import { Tajawal } from "next/font/google";
const f = Tajawal({ subsets: ["arabic", "latin"], weight: ["400", "500", "700", "800"], variable: "--font" });
export const metadata = { title: "AZADOFY — أطلق متجرك بنظام الدفع عند الاستلام" };
export default function RootLayout({ children }) {
  return (<html lang="ar" dir="rtl"><body className={`${f.variable} font-sans`}>{children}</body></html>);
}
