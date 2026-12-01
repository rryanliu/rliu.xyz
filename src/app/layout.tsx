import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import "katex/dist/katex.min.css";

const firaCode = localFont({
  src: "./fonts/FiraCode/FiraCode-VF.woff",
  weight: "300 700",
});

export const metadata: Metadata = {
  title: "R",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${firaCode.className} antialiased text-red-600`}>
        {children}
      </body>
    </html>
  );
}

