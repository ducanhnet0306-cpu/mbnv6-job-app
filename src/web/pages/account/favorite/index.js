import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import { Container } from '@/components/common';
import { useEffect } from 'react';
import { toastUnimplementFeature } from '@/utils/common';
import Meta from '@/components/common/seo/meta';

const FavoriteClassifieds = () => {
  useEffect(() => {
    toastUnimplementFeature();
  }, []);

  return (
    <>
      <Meta title="Tin yêu thích" />
      <Container>Tin yêu thích</Container>
    </>
  );
};

FavoriteClassifieds.config = {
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
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

FavoriteClassifieds.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default FavoriteClassifieds;
