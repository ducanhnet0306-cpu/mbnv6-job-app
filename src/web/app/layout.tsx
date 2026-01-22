// app/layout.tsx
import type { PropsWithChildren } from 'react';
import type { Viewport } from 'next';
import Script from 'next/script';
import { Resources } from '@/resources';
import StyledComponentsRegistry from './registry';

const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT || '';
const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL || '';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href={API_ROOT} crossOrigin="use-credentials" />
        <link rel="dns-prefetch" href={API_ROOT} />
        <link rel="preconnect" href={CDN_URL} crossOrigin="" />
        <link rel="dns-prefetch" href={CDN_URL} />
        <link
          rel="preconnect"
          href="https://www.googleadservices.com"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://www.googleadservices.com" />
        <link rel="preconnect" href="https://www.google.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link
          rel="preconnect"
          href="https://googleads.g.doubleclick.net"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link
          rel="preconnect"
          href="https://www.google-analytics.com"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link
          rel="preconnect"
          href="https://connect.facebook.net"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link
          rel="preconnect"
          href="https://bid.g.doubleclick.net"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://bid.g.doubleclick.net" />

        <Script
          id="datalayer-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.adsbygoogle = window.adsbygoogle || [];
            `
          }}
        />

        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),
                    dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KFP6KV');
            `
          }}
        />

        <Script
          id="adsense"
          strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3000426983537206"
          crossOrigin="anonymous"
        />

        <Script
          id="lazysizes"
          strategy="lazyOnload"
          src="https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js"
        />
      </head>

      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>

        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${Resources.gtm}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
      </body>
    </html>
  );
}
