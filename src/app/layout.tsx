import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { AppProvider } from "@/lib/context";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "CallTecnics · Posadas, Misiones",
  description:
    "Asistente digital para técnicos de Posadas: mapa de casas de repuesto, listas de compra y pedido por WhatsApp.",
  applicationName: "CallTecnics",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "CallTecnics",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#071018",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR" className={outfit.variable}>
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
