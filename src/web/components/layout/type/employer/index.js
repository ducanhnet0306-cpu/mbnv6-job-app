import { useEffect, useMemo } from 'react';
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

const Footer = dynamic(() => import('../../footer'), { ssr: true });

const EmployerLayout = ({ children, config, footer, menuConfig }) => {
  const {
    state: {
      user: { authorized, self }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  const memoizedFooter = useMemo(
    () => <Footer config={config} data={footer} />,
    [config, footer]
  );

  return (
    <div>
      <LayoutWrapper config={config}>
        {config.desktop.sidebar && (
          <SidebarWrapper>
            <Sidebar
              data={self}
              menuConfig={menuConfig}
              authorized={authorized}
            />
          </SidebarWrapper>
        )}

        <LayoutContent>
          <Header config={config} menuConfig={menuConfig} />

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
