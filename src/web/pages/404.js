import { SplitLine } from '@/components/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import { device } from '@/styles/break-points';
import Link from 'next/link';
import styled from 'styled-components';

const NotFoundWrapper = styled.div`
  margin: 24px auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 510px;

  ${device.down.lg`
    max-width: 100%;
    padding: 0 16px;
  `}
`;

const Image = styled.img`
  width: 342px;
  height: 342px;

  ${device.down.lg`
    width: 240px;
    height: 240px;
  `}
`;

const Title = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: #000;
`;

const Description = styled.p`
  margin: 8px 0 16px;

  font-size: 15px;
  font-weight: 400;
  line-height: 23px;
  color: #000;
  text-align: center;
`;

function NotFound() {
  return (
    <>
      <NotFoundWrapper>
        <Image
          src="/images/not-found.png"
          alt="not found"
          width={342}
          height={342}
        />
        <Title>Đã có lỗi xảy ra!</Title>

        <Description>
          Trang bạn đang tìm không còn tồn tại. Vui lòng kiểm tra lại đường dẫn
          hoặc quay lại trang chủ để tiếp tục tìm kiếm
        </Description>

        <Link href="/">
          <Button variant={ButtonVariant.solidBlue} style={{ width: 163 }}>
            Quay về trang chủ
          </Button>
        </Link>
      </NotFoundWrapper>

      <SplitLine heightDesktop={8} heightMobile={8} bgrcolor="#F4F4F4" />
    </>
  );
}

NotFound.config = {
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
      main: true,
      mobile: false,
      showSearch: false,
      showHamburgerMenu: true,
      showOtherBtn: true
    },
    footer: true,
    onTop: false
  },
  isBgr: false
};

export const getStaticProps = async () => {
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config || {};

  return {
    props: {
      menuConfig,
      footer: commonConfig.footer || {}
    }
  };
};

export default NotFound;
