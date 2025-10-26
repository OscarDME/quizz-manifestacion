import "./globals.css"
import { Montserrat } from "next/font/google"
import HotmartSrcListener from "@/components/HotmartSrcListener"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
  variable: "--font-montserrat",
})

export const metadata = {
  title: "Quiz Atracción Cósmica – Descubre Cómo Enamorarlo Según su Signo",
  description:
    "¿Señales mixtas? ¿Se aleja? Descubre cómo enamorarlo entendiendo su signo. Haz el Quiz Atracción Cósmica (GRATIS) y obtén tu Nivel de Amor. Accede al video-programa exclusivo de Anna Herrera 'El Código de Atracción' con 100 frases mágicas (video-guiadas) para activar su obsesión. Incluye 4 video-bonos.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${montserrat.variable}`}>
      <head>
        {/* Favicon ✝️ */}
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✝️</text></svg>"
        />

        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '32264417086505666'); 
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }} 
            src="https://www.facebook.com/tr?id=32264417086505666&ev=PageView&noscript=1"
            alt="facebook pixel"
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className="min-h-screen bg-white text-gray-900 antialiased font-sans">
        {/* 👇 Captura src */}
        <HotmartSrcListener />
        {children}
      </body>
    </html>
  )
}
