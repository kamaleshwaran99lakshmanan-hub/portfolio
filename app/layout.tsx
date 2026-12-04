import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kamaleshwaran L — Backend & Microservices Engineer",
  description: "Portfolio of Kamaleshwaran L, a backend-focused software engineer working with NestJS, TypeScript and PostgreSQL.",
};
export const viewport: Viewport = { themeColor: "#070b14", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the first paint, to avoid a dark flash. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
