import { SplitLine } from 'components/common';
import QuickJob from '@/components/home/quick-job';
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
  jobseekerServices,
  recruiterServices,
  seoServices
} from 'services';
import SlickStyle from '@/styles/slick';
import Banner from '@/components/home/banner';
import SpecialJob from '@/components/home/special-job';
import LatestJob from '@/components/home/latest-job';
import PotentialCandidate from '@/components/home/potential-candidate';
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
import QuickJobV2 from '@/components/home/quick-job-v2';
import { useAppContext } from '@/context';

const trackingIds = [];

const Home = props => {
  const {
    quickJobs,
    banners,
    specialJobs,
    latestJobs,
    potentialCandidates,
    recruiters,
    citiesConfig,
    jobConfig,
    categoryConfig,
    seo
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [newQuickJobs, setNewQuickJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  loadFavoriteClassifieds();
  loadFavoriteCandidates();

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

  useEffect(() => {
    if (quickJobs) {
      setLoading(true);
      const getQuickJobs = quickJobs.slice(0, isMobile ? 5 : 6);

      setNewQuickJobs([
        ...getQuickJobs,
        {
          id: 0,
          name: 'Tất cả ngành nghề',
          icon_pos: { x: '74', y: '2986' },
          url: ''
        }
      ]);

      setLoading(false);
    }
  }, [quickJobs, isMobile]);

  if (isBrowser) {
    const logoutMessage = sessionStorage.getItem(
      Constant.storageKey.logoutMessage
    );
    if (logoutMessage) {
      toast.error(logoutMessage);
      sessionStorage.removeItem(Constant.storageKey.logoutMessage);
    }
  }

  return (
    <>
      <Meta {...seo} />

      <SlickStyle />

      <HomeSearch
        cover="/images/bg-search-desktop.png"
        coverMobile="/images/bg-search-mobile.png"
        citiesConfig={citiesConfig}
      />

      <SplitLine heightMobile={16} heightDesktop={32} />

      {/* <QuickJob title="Tìm việc nhanh theo ngành nghề" items={newQuickJobs} /> */}

      {/**
       * Type của ngành nghề sẽ là open popup
       */}
      <QuickJobV2
        title="Tìm việc nhanh theo ngành nghề"
        items={newQuickJobs}
        quickJobs={quickJobs}
        loading={loading}
      />

      <SpecialJob
        title="Việc làm nổi bật"
        data={specialJobs}
        categoryConfig={categoryConfig}
        jobConfig={jobConfig}
        trackingIds={trackingIds}
      />

      {banners?.length > 0 && <Banner items={banners} />}

      <SplitLine heightMobile={16} heightDesktop={32} />

      <LatestJob
        title="Việc làm mới nhất"
        items={latestJobs?.items || []}
        total={latestJobs?.total}
        categoryConfig={categoryConfig}
        trackingIds={trackingIds}
      />

      <SplitLine heightMobile={16} heightDesktop={32} />

      <CreateJobseekerHome />

      <SplitLine heightMobile={16} heightDesktop={32} />

      <Category />

      <SplitLine heightMobile={16} heightDesktop={32} />

      {/* <PotentialCandidate
        title="Ứng viên tiềm năng"
        items={potentialCandidates?.items || []}
        total={potentialCandidates?.total}
        citiesConfig={citiesConfig}
        jobConfig={jobConfig}
      /> */}

      {/* <SplitLine heightMobile={16} heightDesktop={32} /> */}

      {/* <Recruiter
        title="Doanh nghiệp đang tuyển"
        items={recruiters?.items || []}
        total={recruiters?.total}
      />

      <SplitLine heightMobile={16} heightDesktop={32} /> */}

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
      mobile: true,
      showSearch: false,
      showHamburgerMenu: true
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
  const potentialCandidateTask = getApiResp(
    jobseekerServices.getPotentialCandidates,
    null
  );
  const recruiterTask = getApiResp(recruiterServices.getRecruiterJobPosting, {
    limit: 7
  });
  const jobConfigTask = getApiResp(commonServices.getJobConfig, null);
  const seoTask = getApiResp(seoServices.getHomeSeo, null);

  const [
    commonConfig,
    filterValues,
    banners,
    specialJobs,
    latestJobs,
    potentialCandidates,
    recruiters,
    jobConfig,
    seo
  ] = await Promise.all([
    commonConfigTask,
    filterValuesTask,
    bannerTask,
    specialJobTask,
    latestJobTask,
    potentialCandidateTask,
    recruiterTask,
    jobConfigTask,
    seoTask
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
    potentialCandidates,
    recruiters,
    seo
  };
};

export default Home;
