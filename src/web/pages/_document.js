import Document, { Html, Head, Main, NextScript } from 'next/document';
import { Resources } from '@/resources';
import { ServerStyleSheet } from 'styled-components';

const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT || '';
const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL || '';
const oneSignalAppId = process.env.NEXT_PUBLIC_ONESIGNAL_APPID;
const oneSignalConfig = `(window.OneSignal = window.OneSignal || []);OneSignal.push(function() {OneSignal.init({appId: "${oneSignalAppId}",safari_web_id: "web.onesignal.auto.27841aa0-90c9-472e-b116-e68b5f82c9c6",notifyButton: {enable: false },});});`;

class MyDocument extends Document {
  // static getInitialProps({ renderPage }) {
  //   // Step 1: Create an instance of ServerStyleSheet
  //   const sheet = new ServerStyleSheet();

  //   // Step 2: Retrieve styles from components in the page
  //   const page = renderPage((App) => (props) =>
  //     sheet.collectStyles(<App {...props} />),
  //   );

  //   // Step 3: Extract the styles as <style> tags
  //   const styleTags = sheet.getStyleElement();

  //   // Step 4: Pass styleTags as a prop
  //   return { ...page, styleTags };
  // }
  // Rebuild Robot.txt 11:00 15-03-2024

  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;
    try {
      ctx.renderPage = () =>
        originalRenderPage({
          // useful for wrapping the whole react tree
          enhanceApp: App => props => sheet.collectStyles(<App {...props} />),
          // useful for wrapping in a per-page basis
          enhanceComponent: Component => Component
        });

      // Run the parent `getInitialProps`, it now includes the custom `renderPage`
      const initialProps = await Document.getInitialProps(ctx);

      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        )
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="vi">
        <Head>
          {/* <meta httpEquiv="x-dns-prefetch-control" content="on" /> */}
          <link
            rel="preconnect"
            href={API_ROOT}
            crossOrigin="use-credentials"
          />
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
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,a){w[d]=w[d]||[];w[a]=w[a]||[];})(window,'dataLayer','adsbygoogle');`
            }}
          />
          <script
            id="gtm"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KFP6KV');`
            }}
          />
          <script
            id="adsense"
            data-ad-client="ca-pub-3000426983537206"
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3000426983537206"
            crossOrigin="anonymous"
            defer
          />
          <script
            id="lazysizes"
            src="https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js"
            defer
          />
        </Head>
        <body>
          <Main />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${Resources.gtm}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
