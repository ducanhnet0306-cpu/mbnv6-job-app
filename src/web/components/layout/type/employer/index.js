import { useEffect, useMemo, useState } from 'react';
import {
  LayoutContent,
  LayoutWrapper,
  MainContent,
  SidebarWrapper
} from './style';
import dynamic from 'next/dynamic';
import Header from './header';
import { useAppContext } from '@/context';
import Sidebar from './sidebar';
import { Constant } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { userServices, walletServices } from '@/services';
import { storage } from '@/browser/storage';

const Footer = dynamic(() => import('../../footer'), { ssr: true });

const EmployerLayout = ({ children, config, footer, menuConfig }) => {
  const {
    state: {
      user: { account, authorized, self }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  useEffect(() => {
    storage.setCache(
      Constant.storageKey.layout,
      Constant.layout.style.employer
    );
  }, []);

  useEffect(() => {
    if (authorized) {
      getAccount();
      getLoyalty();
    }
  }, [authorized]);

  const getAccount = async () => {
    const resp = await userServices.getAccount();
    if (resp.success) {
      dispatch({
        type: userAction.SET_ACCOUNT,
        payload: { account: resp.data }
      });
    }
  };

  const memoizedFooter = useMemo(
    () => <Footer config={config} data={footer} />,
    [config, footer]
  );

  const getLoyalty = async () => {
    const resp = await walletServices.getLoyalty();
    if (resp.success) {
      dispatch({
        type: userAction.SET_LOYALTY,
        payload: { loyalty: resp.data }
      });
    }
  };

  return (
    <div>
      <LayoutWrapper config={config}>
        <Header config={config} menuConfig={menuConfig} />
        <LayoutContent>
          {config.desktop.sidebar && (
            <SidebarWrapper>
              <Sidebar
                data={self}
                menuConfig={menuConfig}
                authorized={authorized}
                account={account}
              />
            </SidebarWrapper>
          )}

          <MainContent config={config}>
            {config.auth && !authorized ? null : children}
          </MainContent>
        </LayoutContent>
      </LayoutWrapper>

      {config.footer && memoizedFooter}
    </div>
  );
};

export default EmployerLayout;
