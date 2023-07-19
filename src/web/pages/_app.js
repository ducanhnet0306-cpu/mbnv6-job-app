import Head from 'next/head'
import { AppProvider } from "@/context/app-context";

// class JobApp extends App {
//   render() {
//     const { Component, pageProps } = this.props;
//     return (
//       <AppProvider>
//         <Component {...pageProps} />
//       </AppProvider>
//     );
//   }
// }

function JobApp({ Component, pageProps }) {
  

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=5.0,user-scalable=yes" />
      </Head>

        <AppProvider>
          <Component {...pageProps} />
        </AppProvider>
    </>
  )
}

export default JobApp;