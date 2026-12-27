import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07070c",
};

export const metadata: Metadata = {
  title: "Josué Freitas — Desenvolvedor Backend Júnior",
  description:
    "Portfólio de Josué Freitas, Desenvolvedor Backend Júnior em Manaus, AM. API, banco de dados, transação e dado em tempo real.",
  keywords: [
    "portfólio",
    "backend",
    "golang",
    "PostgreSQL",
    "Docker",
    "APIs REST",
    "Josué Freitas",
    "Manaus",
  ],
  icons: {
    icon: "/FreitasTopLogo.png?v=1",
  },
  openGraph: {
    title: "Josué Freitas — Desenvolvedor Backend Júnior",
    description:
      "Eu construo a parte do sistema que não pode quebrar: API, banco de dados, transação e dado em tempo real.",
    type: "website",
    url: "https://portfolio-freitasdev.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Josué Freitas — Desenvolvedor Backend Júnior",
    description:
      "API, banco de dados, transação e dado em tempo real. Manaus, AM, remoto para todo o Brasil.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Josué Freitas",
              url: "https://portfolio-freitasdev.vercel.app",
              jobTitle: "Desenvolvedor Backend Júnior",
              description:
                "Eu construo a parte do sistema que não pode quebrar: API, banco de dados, transação e dado em tempo real.",
              knowsLanguage: ["pt-BR", "en"],
              sameAs: [
                "https://github.com/developer-freitas",
                "https://www.linkedin.com/in/dev-freitas",
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[#07070c] text-[#f4f4f8] antialiased selection:bg-[#c026d3]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
