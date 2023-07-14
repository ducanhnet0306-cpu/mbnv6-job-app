import { AppContextProvider, useAppContext } from "hooks";
import Layout from "components/layout";
import { Constant } from "resources";
import Head from "next/head";
import { getCommonConfig } from "services";

const defaultLayout = {
  auth: false,
  layout: Constant.layout.style.account,
  isPage: "",
  desktop: {
    header: {
      main: true,
      mobile: false
    },
    footer: true,
    onTop: false
  },
  mobile: {
    header: {
      main: false,
      mobile: false
    },
    footer: false,
    onTop: false
  }
};

const oneSignalAppId = process.env.NEXT_PUBLIC_ONESIGNAL_APPID;
const oneSignalConfig = `(window.OneSignal = window.OneSignal || []);OneSignal.push(function() {OneSignal.init({appId: "${oneSignalAppId}",safari_web_id: "web.onesignal.auto.27841aa0-90c9-472e-b116-e68b5f82c9c6",notifyButton: {enable: false },});});`;

function MyApp({ Component, pageProps }) {
  const layoutConfig = Component.layoutConfig || defaultLayout;

  console.log("layoutConfig :>> ", layoutConfig);

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1.0,maximum-scale=5.0,user-scalable=yes"
        />
        {layoutConfig.isLockMobile && (
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, maximum-scale=1"
          />
        )}
        <script
          dangerouslySetInnerHTML={{
            __html: `(window.dataLayer=window.dataLayer || []);(window.adsbygoogle=window.adsbygoogle || []);${oneSignalConfig}`
          }}
        />
        <script
          id="gtag-base"
          type="text/javascript"
          data-delayedscript="data:text/javascript;base64,KGZ1bmN0aW9uKHcsZCxzLGwsaSl7d1tsXT13W2xdfHxbXTt3W2xdLnB1c2goeydndG0uc3RhcnQnOgpuZXcgRGF0ZSgpLmdldFRpbWUoKSxldmVudDonZ3RtLmpzJ30pO3ZhciBmPWQuZ2V0RWxlbWVudHNCeVRhZ05hbWUocylbMF0sCmo9ZC5jcmVhdGVFbGVtZW50KHMpLGRsPWwhPSdkYXRhTGF5ZXInPycmbD0nK2w6Jyc7ai5hc3luYz10cnVlO2ouc3JjPQonaHR0cHM6Ly93d3cuZ29vZ2xldGFnbWFuYWdlci5jb20vZ3RtLmpzP2lkPScraStkbDtmLnBhcmVudE5vZGUuaW5zZXJ0QmVmb3JlKGosZik7Cn0pKHdpbmRvdyxkb2N1bWVudCwnc2NyaXB0JywnZGF0YUxheWVyJywnR1RNLUtGUDZLVicpOw=="
        ></script>
        <script
          id="delay-script"
          dangerouslySetInnerHTML={{
            __html: `!function(e,t){const o=e.matchMedia("(max-width: 991px)").matches,c=setTimeout(a,10*(o?1e3:1)),n=["keydown","mousemove","wheel","touchmove","touchstart","touchend"];function i(){a(),clearTimeout(c),n.forEach((function(t){e.removeEventListener(t,i,{passive:!0})}))}function a(){const o="data-delayedscript";t.querySelectorAll("script[data-delayedscript]").forEach((function(e){e.setAttribute("src",e.getAttribute(o)),e.removeAttribute(o)})),e.delayed=!0}n.forEach((function(t){e.addEventListener(t,i,{passive:!0})}))}(window,document);`
          }}
        />
        <script
          id="adsense"
          type="text/javascript"
          data-delayedscript="data:text/javascript;base64,IWZ1bmN0aW9uKCl7dmFyIGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgic2NyaXB0Iik7ZS5zZXRBdHRyaWJ1dGUoImNyb3Nzb3JpZ2luIiwiYW5vbnltb3VzIiksZS5zZXRBdHRyaWJ1dGUoImRhdGEtYWQtY2xpZW50IiwiY2EtcHViLTMwMDA0MjY5ODM1MzcyMDYiKSxlLmFzeW5jPSEwLGUuc3JjPSJodHRwczovL3BhZ2VhZDIuZ29vZ2xlc3luZGljYXRpb24uY29tL3BhZ2VhZC9qcy9hZHNieWdvb2dsZS5qcyI7dmFyIHQ9ZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoInNjcmlwdCIpWzBdO3QucGFyZW50Tm9kZS5pbnNlcnRCZWZvcmUoZSx0KX0oKTs="
        ></script>
      </Head>
      <AppContextProvider>
        <Layout layoutConfig={layoutConfig}>
          <Component {...pageProps} />
        </Layout>
      </AppContextProvider>
    </>
  );
}

// MyApp.getInitialProps = async context => {
//   const { Component, ctx } = context;
//   const { req, res, query, asPath } = ctx;

//   const resp = await getCommonConfig();

//   const { state, setState } = useAppContext();

//   const config = {
//     menu_top: resp.config.response.menuTop,
//     menu_home: resp.config.response.menuHome,
//     menu_bottom: resp.config.response.menuBottom,
//     menu_personal: resp.config.response.menuPersonal
//   };

//   const footer = {
//     about: resp.footer.response.about,
//     info: resp.footer.response.info,
//     help: resp.footer.response.help
//   };
//   const categoryConfig = resp.categoryConfig.response;
//   const common = { footer, categoryConfig };

//   const location = { cities: resp.cities.response };

//   setState({ ...state, config, common, location });

//   const pageProps = Component.getInitialProps
//     ? await Component.getInitialProps({ store, ctx, req, res, query, asPath })
//     : {};

//   if (pageProps.filterResult) {
//     // await store.dispatch({
//     //   type: filterAction.filter.SUCCESS,
//     //   response: pageProps.filterResult
//     // });
//   }

//   return { pageProps };
// };

export default MyApp;
