import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fairtrade Contracting Trading & Services | Qatar",
  description:
    "Fairtrade Contracting Trading & Services (FTC) is a Qatar-based company providing construction, building materials trading and hospitality services with a commitment to quality, safety and timely delivery.",
  keywords: [
    "Fairtrade Contracting",
    "Construction Qatar",
    "Substation Construction Kahramaa",
    "Civil Works Doha",
    "Building Materials Trading Qatar",
    "Hospitality Services Qatar",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans antialiased text-slate-900 bg-white selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
