import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Erick Guevara Morales | Portafolio",
  description:
    "Portafolio profesional de Erick Guevara Morales, desarrollador de software enfocado en aplicaciones web, sistemas internos, integraciones y soluciones orientadas a procesos de negocio.",
  keywords: [
    "Erick Guevara Morales",
    "Portafolio",
    "Desarrollador de software",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Python",
    "Flask",
    "PostgreSQL",
    "Desarrollo web",
  ],
  openGraph: {
    title: "Erick Guevara Morales | Portafolio",
    description:
      "Portafolio profesional de Erick Guevara Morales, desarrollador de software enfocado en aplicaciones web, sistemas internos, integraciones y soluciones orientadas a procesos de negocio.",
    type: "website",
    locale: "es_MX",
    images: [
      {
        url: "/Logo_EG.png",
        width: 512,
        height: 512,
        alt: "Logo de Erick Guevara Morales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Erick Guevara Morales | Portafolio",
    description:
      "Portafolio profesional de Erick Guevara Morales, desarrollador de software enfocado en aplicaciones web, sistemas internos, integraciones y soluciones orientadas a procesos de negocio.",
    images: ["/Logo_EG.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${manrope.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}