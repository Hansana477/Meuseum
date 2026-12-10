import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virtual 3D Museum | An Immersive Exhibition Experience",
  description:
    "Explore a beautifully illuminated 3D virtual art gallery and museum experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#0d0f12] text-white">
        {children}
      </body>
    </html>
  );
}
