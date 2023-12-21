import { useMemo } from 'react';
import { LayoutWrapper } from './style';
import dynamic from 'next/dynamic';
import Header from './header';

const Footer = dynamic(() => import('../../footer'), { ssr: true });

const CommonLayout = ({
  children,
  config,
  footer,
  menuConfig,
  filterValues
}) => {
  const memoizedFooter = useMemo(
    () => <Footer config={config} data={footer} />,
    [config, footer]
  );

  return (
    <>
      <Header
        config={config}
        menuConfig={menuConfig}
        filterValues={filterValues}
      />
      <LayoutWrapper config={config}>
        {config.auth && !authorized ? null : children}
      </LayoutWrapper>

      {config.footer && memoizedFooter}
    </>
  );
};

export default CommonLayout;
