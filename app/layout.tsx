import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "St. John's Parish Church - St. John's Parish Church, Entebbe",
  description:
    "St. John's Parish Church, Entebbe - Welcome to St. John's Parish Church. Join us for worship, fellowship, and community outreach as we grow together in faith, service, and love for Christ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
                <link rel="icon" href="/assets/images/logo/favicon.png" type="image/png" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.css" />
        <link rel="stylesheet" href="/assets/css/odometer-theme-default.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.css" />
        <link rel="stylesheet" href="/assets/css/aos.css" />
        <link rel="stylesheet" href="/assets/css/main.css?v=1783593143" />
        <style>{`
          [data-aos] { opacity: 1 !important; transform: none !important; }
        `}</style>
      </head>
      <body className="home-one-bg overflow-x-hidden">
        {children}

        <Script src="https://unpkg.com/@phosphor-icons/web" strategy="beforeInteractive" />
        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/boostrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/waypoints.js" strategy="afterInteractive" />
        <Script src="/assets/js/swiper-bundle.js" strategy="afterInteractive" />
        <Script src="/assets/js/odometer.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/aos.js" strategy="afterInteractive" />
        <Script src="/assets/js/nice-select.js" strategy="afterInteractive" />
        <Script src="/assets/js/range-slider.js" strategy="afterInteractive" />
        <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/SplitText.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollSmoother.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollTrigger.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/custom-gsap.js" strategy="afterInteractive" />
        <Script src="/assets/js/main.js" strategy="afterInteractive" />
        <Script id="hide-preloader" strategy="afterInteractive">
          {`
            (function() {
              function hide() {
                var el = document.getElementById('loading-screen');
                if (el) { el.style.opacity = '0'; el.style.visibility = 'hidden'; el.style.pointerEvents = 'none'; }
              }
              if (document.readyState === 'complete') { setTimeout(hide, 500); }
              else { window.addEventListener('load', function() { setTimeout(hide, 500); }); setTimeout(hide, 1200); }
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
