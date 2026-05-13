import { Html, Head, Main, NextScript } from "next/document";

// Analytics IDs
const GTM_ID = 'GTM-K2KZ5XR4';
const GA4_ID = 'G-QZ8V1X83W';
const META_PIXEL_ID = '8743860119455304';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* ===== GOOGLE TAG MANAGER ===== */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />

        {/* ===== GOOGLE ANALYTICS (GA4) ===== */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA4_ID}', {
                send_page_view: false,
              });
            `,
          }}
        />

        {/* ===== META PIXEL ===== */}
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
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `,
          }}
        />

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        {/* ===== FAVICONS ===== */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2" />
        
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />

        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />

        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png?v=2" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png?v=2" />

        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png?v=2" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon-512x512.png?v=2" />

        <link rel="apple-touch-icon" href="/favicon-192x192.png?v=2" />
        <link rel="manifest" href="/manifest.json?v=2" />


        {/* ===== META / SOCIAL ===== */}
        <meta name="theme-color" content="#7350FF" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/image/logo.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/image/logo.png" />

        {/* ===== SCRIPTS ===== */}
        <script async src="https://pay.google.com/gp/p/js/pay.js" />
        <script async src="https://js.stripe.com/v3/"></script>

      </Head>
      <body className="antialiased">
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
