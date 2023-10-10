import { Constant } from 'resources';
import { getCommonConfig } from '@/services';
import Notification from '@/components/common/notification';
import styled from 'styled-components';
import { Container } from '@/components/common';

const PageContainter = styled(Container)`
  max-width: 360px;
`;

const PageHeader = styled.div`
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;

  h3 {
    font-size: 18px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;

const NotificationPage = () => {
  return (
    <PageContainter>
      <PageHeader>
        <h3>Thông báo</h3>
      </PageHeader>

      <Notification />
    </PageContainter>
  );
};

NotificationPage.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: false,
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
    footer: true,
    onTop: false
  },
  isBgr: true
};

NotificationPage.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config
  };
};

export default NotificationPage;
