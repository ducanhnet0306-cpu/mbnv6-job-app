import { useEffect, useMemo } from 'react';
import { LayoutWrapper } from './style';
import dynamic from 'next/dynamic';
import Header from './header';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';
import { storage } from '@/browser/storage';

const Footer = dynamic(() => import('../../footer'), { ssr: true });

const CommonLayout = ({
  children,
  config,
  footer,
  menuConfig,
  filterValues
}) => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.jobseeker }
    });
  }, []);

  useEffect(() => {
    storage.setCache(Constant.storageKey.layout, Constant.layout.style.common);
  }, []);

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
