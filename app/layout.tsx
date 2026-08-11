import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Miloo Promoter Bot",
  description: "Auto-skip chat interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
