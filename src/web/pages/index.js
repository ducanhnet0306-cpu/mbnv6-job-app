import { SplitLine } from 'components/common';
import HomeSearch from '@/components/home/search';
import Category from 'components/home/category';
import { Constant } from 'resources';
import {
  bannerServices,
  classifiedServices,
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  orgServices,
  seoServices
} from 'services';
import SlickStyle from '@/styles/slick';
import Banner from '@/components/home/banner';
import SpecialJob from '@/components/home/special-job';
import LatestJob from '@/components/home/latest-job';
import {
  loadFavoriteCandidates,
  loadFavoriteClassifieds
} from '@/utils/favorites';
import { useEffect, useState } from 'react';
import Meta from '@/components/common/seo/meta';
import SEO from '@/components/common/seo';
import CreateJobseekerHome from '@/components/home/create-jobseeker';
import { isBrowser } from '@/utils/common';
import { toast } from 'react-toastify';
import { trackingImpression } from '@/utils/listing';
import QuickJob from '@/components/home/quick-job';
import Recruiter from '@/components/home/recruiter';
import { getPopularSearches } from '@/components/home/search/data';

const trackingIds = [];

const Home = props => {
  const {
    quickJobs,
    banners,
    specialJobs,
    latestJobs,
    citiesConfig,
    jobConfig,
    categoryConfig,
    seo,
    organizations,
    popularSearches,
    latestEnterprises
  } = props;
  loadFavoriteClassifieds();
  loadFavoriteCandidates();

  const [showBanner, setShowBanner] = useState(false);
  // hideBanner = true sẽ ẩn và ngược lại

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Home',
      page_platform: 'Web'
    });
  }, []);

  useEffect(() => {
    let t = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(t);
  }, []);

  if (isBrowser) {
    const logoutMessage = sessionStorage.getItem(
      Constant.storageKey.logoutMessage
    );
    if (logoutMessage) {
      toast.error(logoutMessage);
      sessionStorage.removeItem(Constant.storageKey.logoutMessage);
    }
  }

  useEffect(() => {
    const time = setTimeout(() => {
      setShowBanner(true);
    }, 2000);

    return () => clearTimeout(time);
  }, []);

  return (
    <>
      <Meta {...seo} />

      <SlickStyle />

      <HomeSearch
        citiesConfig={citiesConfig}
        popularSearches={popularSearches}
      />

      <SplitLine heightMobile={16} heightDesktop={12} />

      <QuickJob
        title="Tìm việc nhanh theo ngành nghề"
        quickJobs={quickJobs || []}
      />

      <Recruiter
        title="Doanh nghiệp nổi bật"
        items={organizations?.items || []}
        total={organizations?.total}
      />

      <SpecialJob
        title="Việc làm nổi bật"
        items={specialJobs?.items || []}
        categoryConfig={categoryConfig}
        jobConfig={jobConfig}
        trackingIds={trackingIds}
        total={specialJobs?.total}
      />

      {banners?.length > 0 && <Banner items={banners} />}

      {latestEnterprises?.items?.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={32} />
          <LatestJob
            title="Tin từ doanh nghiệp"
            items={latestEnterprises?.items || []}
            total={latestEnterprises?.total}
            categoryConfig={categoryConfig}
            trackingIds={trackingIds}
            typeItem="business"
          />
        </>
      )}

      {latestEnterprises?.items?.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={32} />
          <LatestJob
            title="Tin từ doanh nghiệp"
            items={latestEnterprises?.items || []}
            total={latestEnterprises?.total}
            categoryConfig={categoryConfig}
            trackingIds={trackingIds}
            typeItem="business"
          />
        </>
      )}

      <SplitLine heightMobile={16} heightDesktop={24} />

      <LatestJob
        title="Việc làm mới nhất"
        items={latestJobs?.items || []}
        total={latestJobs?.total}
        categoryConfig={categoryConfig}
        trackingIds={trackingIds}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <CreateJobseekerHome />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <Category />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <SEO data={seo} />
    </>
  );
};

Home.config = {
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
  isBgr: true
};

Home.getInitialProps = async () => {
  const commonConfigTask = getCommonConfig();
  const filterValuesTask = getApiResp(filterServices.getFilterValues, {
    category_id: 2,
    subcategory_id: 3
  });
  const bannerTask = getApiResp(bannerServices.getBanners, {
    code: 'job-home'
  });
  const specialJobTask = getApiResp(classifiedServices.getSpecials, {
    offset: 0,
    limit: 6,
    category_id: Constant.catId,
    page_type: 'home'
  });
  const latestJobTask = getApiResp(classifiedServices.getLatestJobs, {
    offset: 0,
    limit: 9
  });

  const organizationsTask = getApiResp(orgServices.getOrganizations, {
    offset: 0,
    limit: 6
  });
  const jobConfigTask = getApiResp(commonServices.getJobConfig, null);
  const seoTask = getApiResp(seoServices.getHomeSeo, null);

  const popularSearches = getPopularSearches();

  const latestEnterpriseTask = getApiResp(
    classifiedServices.getLatestEnterprise,
    {
      offset: 0,
      limit: 9
    }
  );

  const [
    commonConfig,
    filterValues,
    banners,
    specialJobs,
    latestJobs,
    jobConfig,
    seo,
    organizations,
    latestEnterprises
  ] = await Promise.all([
    commonConfigTask,
    filterValuesTask,
    bannerTask,
    specialJobTask,
    latestJobTask,
    jobConfigTask,
    seoTask,
    organizationsTask,
    latestEnterpriseTask
  ]);

  const menuConfig = commonConfig.config;

  const quickJobs = filterValues?.links || [];

  return {
    menuConfig,
    footer: commonConfig.footer,
    citiesConfig: commonConfig.cities,
    categoryConfig: commonConfig.categories,
    jobConfig,
    quickJobs,
    banners,
    specialJobs,
    latestJobs,
    seo,
    organizations,
    popularSearches,
    latestEnterprises
  };
};

export default Home;
