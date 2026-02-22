import type { Metadata } from "next";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";

export const metadata: Metadata = {
  title: "idealo - Preisvergleich",
  description: "Finde die besten Preise für Elektronik, Mode, Sport und mehr. Über 600 Millionen Angebote von 50.000 Händlern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="antialiased font-sans">
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
