import { Constant } from 'resources';
import { getCommonConfig } from '@/services';
import Notification from '@/components/common/notification';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import Meta from '@/components/common/seo/meta';

const PageContainter = styled.div`
  width: 100%;
  margin: 32px auto;
  position: relative;
  padding: 0;
  box-shadow: 0px 1px 4px 0px #00000033;
  border-radius: 8px;
  background: #ffffff;

  ${device.up.lg`
    max-width: 600px;
  `};

  ${device.down.md`
  margin: 0px auto
  `}
`;

const PageHeader = styled.div`
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;

  h3 {
    font-size: 18px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;

const NotificationPage = () => {
  return (
    <>
      <Meta title="Thông báo" />
      <PageContainter>
        <PageHeader>
          <h3>Thông báo</h3>
        </PageHeader>
        <LineHR />

        <Notification />
      </PageContainter>
    </>
  );
};

NotificationPage.config = {
  auth: false,
  layout: Constant.layout.style.common,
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
      mobile: true,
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
