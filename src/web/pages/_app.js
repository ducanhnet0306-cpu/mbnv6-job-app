import { AppProvider } from '@/context';
import Layout, { defaultLayout } from '@/components/layout';
import Head from 'next/head';
import { StyleSheetManager } from 'styled-components';
import isPropValid from '@emotion/is-prop-valid';
import ErrorBoundary from '@/components/common/error-boundary';
import '@/styles/globals.css';
import GlobalStyle from '@/styles/global-style';
import { Fragment } from 'react';

function MyApp({ Component, pageProps }) {
  const config = Component.config || defaultLayout;
  const { menuConfig, footer, filterValues, jobConfig, citiesConfig } =
    pageProps;

  // Layout-config được set mặc định cho từng page. Khi xảy ra lỗi 500 sẽ render `_error.js` page.
  // Lúc này không xác định được layout-type hiện tại của page bị lỗi nên không render layout.
  // Không xử lý type trong layout vì layout có các hook gọi api, nếu render Layout các hook sẽ active
  // dẫn đến dư các request api. (Có thể chặn được trong hook đó nhưng logic trở nên phức tạp).
  const RenderLayout = config.isError ? Fragment : Layout;

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
      </Head>
      <StyleSheetManager shouldForwardProp={isPropValid}>
        <GlobalStyle isBgr={config.isBgr} />

        <AppProvider>
          <RenderLayout
            config={config}
            footer={footer}
            menuConfig={menuConfig || {}}
            filterValues={filterValues}
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
          >
            <ErrorBoundary>
              <Component {...pageProps} config={config} />
            </ErrorBoundary>
          </RenderLayout>
        </AppProvider>
      </StyleSheetManager>
    </>
  );
}

export default MyApp;
