import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lingua CRM",
  description: "CRM для небольшой языковой школы",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
