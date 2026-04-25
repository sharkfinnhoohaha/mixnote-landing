import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MixNote — Turn Vague Feedback Into Laser-Sharp Mixes",
  description: "Client feedback platform for mixing and mastering engineers. Click-to-comment on waveforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-mix-dark text-white">{children}</body>
    </html>
  );
}
