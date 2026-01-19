import { useEffect, useMemo } from 'react';
import {
  LayoutContent,
  LayoutWrapper,
  LoadingWrapper,
  MainContent,
  SidebarWrapper
} from './style';
import dynamic from 'next/dynamic';
import Header from './header';
import { useAppContext } from '@/context';
import Sidebar from './sidebar';
import { Constant, Resources } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { userServices, walletServices } from '@/services';
import Image from 'next/image';
import { SpinnerLoading } from '@/components/common';
import { useCommon, UseCommonType } from '@/hooks/use-common';

const Footer = dynamic(() => import('../../footer'), { ssr: true });
const LoadingScreen = () => {
  return (
    <LoadingWrapper>
      <span className="content">
        <SpinnerLoading />

        <Image
          src={Resources.icon.logo}
          alt="Việc làm"
          title="Việc làm"
          className="logo"
          width={180}
          height={30}
          unoptimized={true}
          priority={true}
        />
      </span>
    </LoadingWrapper>
  );
};
const EmployerLayout = ({ children, config, footer, menuConfig }) => {
  const {
    state: {
      user: { account, authorized, self, loadingAuthorized },
      common: {
        commonData: { cities, jobConfig }
      }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    console.log('loadingAuthorized >>', loadingAuthorized);
  }, [loadingAuthorized]);

  useCommon(UseCommonType.Cities);
  useCommon(UseCommonType.JobConfig);

  useEffect(() => {
    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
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

  const isListing = config.desktop.isListing;

  return (
    <div>
      <LayoutWrapper config={config}>
        <Header
          config={config}
          menuConfig={menuConfig}
          jobConfig={jobConfig}
          citiesConfig={cities}
        />
        <LayoutContent>
          {isListing && loadingAuthorized ? (
            <LoadingScreen />
          ) : (
            <>
              {config.desktop.sidebar && (
                <>
                  {isListing && !authorized ? null : (
                    <SidebarWrapper>
                      <Sidebar
                        data={self}
                        menuConfig={menuConfig}
                        authorized={authorized}
                        account={account}
                      />
                    </SidebarWrapper>
                  )}
                </>
              )}
              <MainContent config={config} authorized={authorized}>
                {config.auth && !authorized ? null : children}
              </MainContent>
            </>
          )}
        </LayoutContent>
      </LayoutWrapper>
      {isListing && loadingAuthorized ? null : (
        <>{config.footer && memoizedFooter}</>
      )}
    </div>
  );
};

export default EmployerLayout;
