import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OSHA Injury Rate Calculator",
  description: "Calculate TRIR and DART from OSHA Form 300A numbers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
