import { Breadcrumb, Container } from '@/components/common';
import Meta from '@/components/common/seo/meta';
import BusinessListingComponent from '@/components/doanh-nghiep';
import Banner from '@/components/doanh-nghiep/banner';
import { useAppContext } from '@/context';
import { useCommon, UseCommonType } from '@/hooks/use-common';
import { Constant } from '@/resources';
import {
  bannerServices,
  commonServices,
  getApiResp,
  getCommonConfig
} from '@/services';
import SlickStyle from '@/styles/slick';
import React from 'react';

const breadcrumb = [
  { url: '/', name: 'Trang chủ' },
  { url: '/doanh-nghiep', name: 'Danh sách công ty' }
];

const BusinessListing = ({ banners, jobConfig = {} }) => {
  const {
    state: {
      common: {
        commonData: { cities }
      }
    }
  } = useAppContext();

  useCommon(UseCommonType.Cities);

  return (
    <>
      <Meta title="Doanh nghiệp" />
      <SlickStyle />
      <Container>
        <Breadcrumb
          data={breadcrumb}
          layoutStyle={Constant.layout.style.common}
        />

        {banners?.length > 0 && <Banner items={banners} />}

        <BusinessListingComponent jobConfig={jobConfig} citiesConfig={cities} />
      </Container>
    </>
  );
};

BusinessListing.config = {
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
  isBgr: false
};

BusinessListing.getInitialProps = async () => {
  const commonConfigTask = getCommonConfig();
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const bannerTask = getApiResp(bannerServices.getBanners, {
    code: 'orgs'
  });

  const [commonConfig, jobConfig, banners] = await Promise.all([
    commonConfigTask,
    jobConfigTask,
    bannerTask
  ]);

  const menuConfig = commonConfig.config;

  return {
    menuConfig,
    footer: commonConfig.footer,
    citiesConfig: commonConfig.cities,
    banners,
    jobConfig
  };
};

export default BusinessListing;
