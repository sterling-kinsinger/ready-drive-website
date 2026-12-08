import "~/styles/globals.css";

import { type Metadata } from "next";
import {
  Archivo,
  JetBrains_Mono,
  Libre_Caslon_Display,
  Libre_Caslon_Text,
} from "next/font/google";

export const metadata: Metadata = {
  title: "Survive Drive · Knowledge that outlasts the grid",
  description:
    "Offline survival libraries on rugged drives. No internet, no cell towers, no subscription. Loaded, tested and packed in North Idaho.",
};

// The brand's three type voices, served from our own site by Next.js.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
const caslonDisplay = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caslon-display",
});
const caslonText = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-caslon-text",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${caslonDisplay.variable} ${caslonText.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
