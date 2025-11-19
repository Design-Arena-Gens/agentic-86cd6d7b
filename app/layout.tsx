import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Design Arena | Transversalización CEA",
  description:
    "Orientaciones didácticas para la transversalización de la Cátedra de Estudios Afrocolombianos en colegios de Bogotá."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
