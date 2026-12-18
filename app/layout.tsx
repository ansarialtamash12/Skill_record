import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
const f = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
export const metadata = { title: "Skills Record · Employee Skills Intelligence", description: "Right skills. Right people. Right opportunities." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={f.variable + " font-sans"}>{children}</body></html>);
}
