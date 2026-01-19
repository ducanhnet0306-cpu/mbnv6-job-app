'use client';
import GlobalStyle from '@/styles/global-style';
import LayoutApp from '.';
import { AppProvider } from '@/context';
import ErrorBoundary from '@/components/common/error-boundary';
import { Fragment } from 'react';

export default function PageWrapper({ layoutConfig, children }) {
  const { menuConfig, footer, filterValues, jobConfig, citiesConfig, config } =
    layoutConfig;
  const RenderLayout = config.isError ? Fragment : LayoutApp;

  return (
    <>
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
          <ErrorBoundary>{children}</ErrorBoundary>
        </RenderLayout>
      </AppProvider>
    </>
  );
}
