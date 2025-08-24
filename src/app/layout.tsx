import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/lib/Providers";

// ✅ Third-party styles from node_modules
import "remixicon/fonts/remixicon.css";
import "react-toastify/dist/ReactToastify.css";
import "react-confirm-alert/src/react-confirm-alert.css";
import "react-quill/dist/quill.snow.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Script from "next/script";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import 'leaflet/dist/leaflet.css';
import GTMTracker from "./GTMTracker";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Product Details Project",
  description: "SteadFast cart e-commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     <head>
         {/* GTM Script */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');
            `,
          }}
        />


         {/* Facebook Pixel Script */}
  <Script
    id="fb-pixel"
    strategy="afterInteractive"
    dangerouslySetInnerHTML={{
      __html: `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src='https://connect.facebook.net/en_US/fbevents.js';
        s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script');
        
        fbq('init', '${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');
        fbq('track', 'PageView');
      `,
    }}
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
    rel="stylesheet"
  />
   <link href="https://kendo.cdn.telerik.com/2022.1.119/styles/kendo.default-v2.min.css" rel="stylesheet" />
  <link
    href="https://cdn.jsdelivr.net/npm/remixicon@2.5.0/fonts/remixicon.css"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/react-toastify@9.1.1/dist/ReactToastify.min.css"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/react-confirm-alert@3.0.6/src/react-confirm-alert.css"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/react-quill@2.0.0/dist/quill.snow.css"
    rel="stylesheet"
  />
  <link
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
    rel="stylesheet"
  />
  <link
    href="https://code.jquery.com/ui/1.13.2/themes/base/jquery-ui.css"
    rel="stylesheet"
  />
  <link
    href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css"
    rel="stylesheet"
  />
  <link
    href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css"
    rel="stylesheet"
  />
</head>

      <body className={inter.className}>
        <Providers>{children}</Providers>
        <GTMTracker />

        {/* ✅ Load local JS files from /public/assets/js (no "public" in the path) */}
        <Script src="https://kendo.cdn.telerik.com/2022.1.119/js/kendo.all.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/bootstrap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/fontAwsome.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery-3.5.1.slim.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery-3.6.0.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery-ui.js" strategy="afterInteractive" />
        <Script src="/assets/js/loader.js" strategy="afterInteractive" />
        <Script src="/assets/js/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/range.js" strategy="afterInteractive" />
        <Script src="/assets/js/script.js" strategy="afterInteractive" />
        <Script src="/assets/js/sidebartoggle.js" strategy="afterInteractive" />
        {/* <Script src="/assets/js/slick.min.js" strategy="afterInteractive" /> */}
        {/* <Script src="/assets/js/slider.js" strategy="afterInteractive" /> */}
        <Script src="/assets/js/zoomsl.js" strategy="afterInteractive" />
        <Script src="/assets/js/zoomsl.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/zoomsl.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/videoScript.js" strategy="afterInteractive" /> 
        <Script src="/assets/js/customZoom" strategy="afterInteractive" /> 
        <Script src="/assets/js/videoplay" strategy="afterInteractive" /> 
      </body>
    </html>
  );
}
