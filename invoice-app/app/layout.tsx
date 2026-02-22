import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAF BAT Villa Construction - Invoice Manager",
  description: "Professional invoice and quote management for ZAF BAT Villa Construction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
