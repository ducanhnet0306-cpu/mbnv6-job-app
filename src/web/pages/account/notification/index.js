import { Constant, Resources } from 'resources';
import { getCommonConfig } from '@/services';
import Notification from '@/components/common/notification';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import Meta from '@/components/common/seo/meta';
import { LineHR } from '@/components/common';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';

const PageContainter = styled.div`
  width: 100%;
  max-width: 600px;
  margin: 32px auto;
  position: relative;
  padding: 0;
  box-shadow: 0px 1px 4px 0px #00000033;
  border-radius: 8px;
  background: #ffffff;

  ${device.down.md`
    margin: 0px;
    height: 100vh;
    overflow: auto;
  `}
`;

const PageHeader = styled.div`
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;

  h3 {
    font-size: 18px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;

const NotificationPage = () => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const onBack = () => {
    if (history.length === 1) {
      router.push('/');
    } else {
      router.back();
    }
  };

  return (
    <>
      <Meta title="Thông báo" />
      <PageContainter>
        <PageHeader>
          {isMobile ? (
            <img
              className="icon"
              onClick={onBack}
              src="/icons/chevron-left.svg"
              alt=""
            />
          ) : (
            <div></div>
          )}

          <h3>Thông báo</h3>
          <div></div>
        </PageHeader>
        <LineHR />

        <Notification />
      </PageContainter>
    </>
  );
};

NotificationPage.config = {
  auth: false,
  layout: Constant.layout.style.dynamic,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

NotificationPage.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default NotificationPage;
