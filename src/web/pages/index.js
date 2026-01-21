import { SplitLine } from '@/components/common';
import HomeSearch from '@/components/home/search';
import Category from '@/components/home/category';
import { Constant, Resources } from '@/resources';
import {
  bannerServices,
  classifiedServices,
  filterServices,
  getApiResp,
  getInitCommonConfig,
  orgServices,
  seoServices
} from '@/services';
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
import { useCommon, UseCommonType } from '@/hooks/use-common';
import { useAppContext } from '@/context';
import { gaPageView } from '@/utils/ga-pageview';
import dynamic from 'next/dynamic';
import SuggestBottomBar from '@/components/common/suggest-bottom-bar';
import { useRouter } from 'next/router';

const LoginPopup = dynamic(() => import('@/components/common/login-popup'), {
  ssr: false
});

const trackingIds = [];

const Home = props => {
  const {
    quickJobs,
    banners,
    specialJobs,
    latestJobs,

    seo,
    organizations,
    popularSearches,
    latestEnterprises
  } = props;

  loadFavoriteClassifieds();
  loadFavoriteCandidates();

  const router = useRouter();

  const {
    state: {
      common: {
        commonData: { cities, categories }
      },
      user: { self, authorized }
    }
  } = useAppContext();

  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');
  const [isShowSuggestPosting, setIsShowSuggestPosting] = useState(false);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EmploymentAgency',
        '@id': 'https://vieclam.net/#employmentAgency',
        name: 'vieclam.net',
        legalName: 'Công Ty Cổ Phần Định Anh',
        url: 'https://vieclam.net/',
        logo: 'https://vieclam.net/logo/vieclam.svg',
        image: 'https://vieclam.net/logo/vieclam.svg',
        telephone: '+84-28-7300-1234',
        priceRange: '$$$',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+84-28-7300-1234',
          contactType: 'Customer Service',
          email: 'trogiup@vieclam.net',
          availableLanguage: ['Vietnamese']
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'A35 Nam Quang 2, Phú Mỹ Hưng, P.Tân Phong, Quận 7, TP.Hồ Chí Minh',
          addressLocality: 'Thành phố Hồ Chí Minh',
          addressRegion: 'HCM',
          postalCode: '700000',
          addressCountry: 'VN'
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'https://schema.org/Monday',
              'https://schema.org/Tuesday',
              'https://schema.org/Wednesday',
              'https://schema.org/Thursday',
              'https://schema.org/Friday'
            ],
            opens: '08:30',
            closes: '12:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'https://schema.org/Monday',
              'https://schema.org/Tuesday',
              'https://schema.org/Wednesday',
              'https://schema.org/Thursday',
              'https://schema.org/Friday'
            ],
            opens: '13:00',
            closes: '17:30'
          }
        ],
        sameAs: [
          'https://www.facebook.com/vieclamnet.official/',
          'https://www.youtube.com/@Vieclam_net',
          'https://www.tiktok.com/@vieclamnet',
          'https://twitter.com/Vieclamnet1993',
          'https://www.linkedin.com/in/vieclam-net-5b880b2b8/',
          'https://www.instagram.com/vieclamnet.web1993/',
          'https://www.behance.net/vieclamnet'
        ],
        foundingDate: '2008-12-11'
      }
    ]
  };

  useCommon(UseCommonType.Categories);
  useCommon(UseCommonType.Cities);

  useEffect(() => {
    gaPageView('Home', null, self);
  }, []);

  useEffect(() => {
    let t = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(t);
  }, []);

  // Xử lý hiển thị bottom bar đăng tin miễn phí
  useEffect(() => {
    const isShowOnce = sessionStorage.getItem('is_show_posting_home_once');
    const timer = setTimeout(() => {
      if (!isShowOnce) {
        setIsShowSuggestPosting(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handlePosting = async e => {
    e.preventDefault();

    if (!authorized) {
      setOpenLogin(true);
      setReturnUrl(Resources.pages.postingFlow);
      setStep('login');
    } else {
      const resp = await classifiedServices.postingCheckBlock({
        site_id: 3
      });
      if (resp.success) {
        router.push(Resources.pages.postingFlow);
      } else {
        toast.error(resp.error?.message || Resources.generalError);
      }
    }
  };

  const handleClose = () => {
    setIsShowSuggestPosting(false);
    sessionStorage.setItem('is_show_posting_home_once', true);
  };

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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema)
        }}
      />

      <SlickStyle />

      <HomeSearch citiesConfig={cities} popularSearches={popularSearches} />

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
        categoryConfig={categories}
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
            categoryConfig={categories}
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
        categoryConfig={categories}
        trackingIds={trackingIds}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <CreateJobseekerHome
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <Category
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <SEO data={seo} />

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}

      {isShowSuggestPosting && (
        <SuggestBottomBar
          content={() => (
            <div>Bạn đang cần tuyển dụng? Đăng tin miễn phí ngay!</div>
          )}
          contentAction={() => (
            <a href={Resources.pages.postingFlow} onClick={handlePosting}>
              Đăng tin miễn phí
            </a>
          )}
          isOpen={isShowSuggestPosting}
          handleClose={handleClose}
        />
      )}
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
  const commonConfigTask = getInitCommonConfig();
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
    limit: 18
  });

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
    seo,
    organizations,
    latestEnterprises
  ] = await Promise.all([
    commonConfigTask,
    filterValuesTask,
    bannerTask,
    specialJobTask,
    latestJobTask,
    seoTask,
    organizationsTask,
    latestEnterpriseTask
  ]);

  const menuConfig = commonConfig.config;

  const quickJobs = filterValues?.links || [];

  return {
    menuConfig,
    footer: commonConfig.footer,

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
