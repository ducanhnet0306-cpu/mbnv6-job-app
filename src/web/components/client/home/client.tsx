'use client';

import { SplitLine } from '@/components/common';
import { Constant, Resources } from '@/resources';
import { classifiedServices, jobServices } from '@/services';
import SlickStyle from '@/styles/slick';

import {
  loadFavoriteCandidates,
  loadFavoriteClassifieds
} from '@/utils/favorites';
import { useEffect, useState } from 'react';
import Meta from '@/components/common/seo/meta';
import SEO from '@/components/common/seo';
import { isBrowser } from '@/utils/common';
import { toast } from 'react-toastify';
import { trackingImpression } from '@/utils/listing';
import { useCommon, UseCommonType } from '@/hooks/use-common';
import { useAppContext } from '@/context';
import { gaPageView } from '@/utils/ga-pageview';
import dynamic from 'next/dynamic';
import SuggestBottomBar from '@/components/common/suggest-bottom-bar';
import { useRouter } from 'next/navigation';
import { MouseEvent } from 'react';
import TopHomeContent from '@/components/home/top';
import { LinkItem, PopularSearch } from '@/types/link.types';
import { BannerData } from '@/types/seo.types';
import CreateJobseekerHome from '@/components/home/create-jobseeker';
import ProposedJob from '@/components/home/proposed-job';
import JobBoxSuggest from '@/components/home/job-box/suggest';
import { ClassifiedList } from '@/types/listing.types';
import RewardBadgeNotify from '@/components/home/reward-badge';
import { isDateHasReward } from '@/utils/range-date';

const LoginPopup = dynamic(() => import('@/components/common/login-popup'), {
  ssr: false
});

interface SEOData {
  id: number;
  title?: string;
  keywords?: string;
  canonical?: string;
  head_title?: string;
  [key: string]: any;
}

interface HomeClientProps {
  quickJobs?: LinkItem[];
  banners?: BannerData[];
  seo?: SEOData;
  organizations?: ClassifiedList;
  popularSearches?: PopularSearch[];
  latestEnterprises?: ClassifiedList;
  latestJobs?: ClassifiedList;
  bestJobs?: ClassifiedList;
}

interface OrganizationSchema {
  '@context': string;
  '@graph': Array<{
    '@type': string;
    '@id': string;
    name: string;
    legalName: string;
    url: string;
    logo: string;
    image: string;
    telephone: string;
    priceRange: string;
    contactPoint: {
      '@type': string;
      telephone: string;
      contactType: string;
      email: string;
      availableLanguage: string[];
    };
    address: {
      '@type': string;
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
    openingHoursSpecification: Array<{
      '@type': string;
      dayOfWeek: string[];
      opens: string;
      closes: string;
    }>;
    sameAs: string[];
    foundingDate: string;
  }>;
}

const trackingIds: string[] = [];

export default function HomeClient(props: HomeClientProps) {
  const {
    quickJobs,
    banners,
    seo,
    organizations,
    popularSearches,
    latestEnterprises,
    bestJobs,
    latestJobs
  } = props;

  loadFavoriteClassifieds();
  loadFavoriteCandidates();

  const router = useRouter();

  const {
    state: {
      common: {
        commonData: { cities, jobConfig }
      },
      user: { self, authorized, jobseeker }
    }
  } = useAppContext();

  const [openLogin, setOpenLogin] = useState<boolean>(false);
  const [step, setStep] = useState<string>('');
  const [returnUrl, setReturnUrl] = useState<string>('');
  const [isShowSuggestPosting, setIsShowSuggestPosting] =
    useState<boolean>(false);
  const [suggestCV, setSuggestCV] = useState<ClassifiedList>({
    items: [],
    total: 0
  });

  useEffect(() => {
    if (authorized) {
      getSuggestCV();
    }
  }, [authorized]);

  const organizationSchema: OrganizationSchema = {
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
  useCommon(UseCommonType.JobConfig);

  useEffect(() => {
    if (!self) return;
    gaPageView('Home', null, self);
  }, [self]);

  useEffect(() => {
    const timer = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(timer);
  }, []);

  // // Xử lý hiển thị bottom bar đăng tin miễn phí
  // useEffect(() => {
  //   const isShowOnce = sessionStorage.getItem('is_show_posting_home_once');
  //   const timer = setTimeout(() => {
  //     if (!isShowOnce) {
  //       setIsShowSuggestPosting(true);
  //     }
  //   }, 3000);

  //   return () => clearTimeout(timer);
  // }, []);

  const handlePosting = async (
    e: MouseEvent<HTMLAnchorElement>
  ): Promise<void> => {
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

  const handleClose = (): void => {
    setIsShowSuggestPosting(false);
    sessionStorage.setItem('is_show_posting_home_once', 'true');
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

  const getSuggestCV = async () => {
    const resp = await jobServices.getListSuggestCV({
      offset: 0,
      limit: 18
    });
    if (resp.success) {
      setSuggestCV(resp.data);
    } else {
      setSuggestCV({ items: [], total: 0 });
    }
  };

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
      <RewardBadgeNotify />
      <TopHomeContent
        banners={banners || []}
        citiesConfig={cities || {}}
        popularSearches={popularSearches || ([] as PopularSearch[])}
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
        quickJobs={quickJobs || []}
      />

      {bestJobs?.items && bestJobs.items.length > 0 && (
        <>
          <SplitLine heightMobile={24} heightDesktop={32} />
          <JobBoxSuggest
            title="Việc làm tốt nhất"
            items={bestJobs.items}
            total={bestJobs.total}
            jobConfig={jobConfig}
            urlNextPage="/viec-lam-tot-nhat"
          />
        </>
      )}
      {organizations?.items && organizations?.items?.length > 0 && (
        <>
          <SplitLine heightMobile={24} heightDesktop={32} />
          <JobBoxSuggest
            title="Doanh nghiệp nổi bật"
            items={organizations.items || []}
            total={organizations.total}
            jobConfig={jobConfig}
            typeCard="organization-special"
            urlNextPage="/doanh-nghiep"
          />
        </>
      )}

      {latestEnterprises?.items && latestEnterprises.items.length > 0 && (
        <>
          <SplitLine heightMobile={24} heightDesktop={32} />
          <JobBoxSuggest
            title="Tin từ doanh nghiệp"
            items={latestEnterprises.items || []}
            total={latestEnterprises.total}
            jobConfig={jobConfig}
            urlNextPage=""
            typeCard="business"
          />
        </>
      )}

      {!jobseeker ? (
        <>
          <SplitLine heightMobile={24} heightDesktop={32} />
          <ProposedJob
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />
        </>
      ) : (
        <>
          {suggestCV?.items && suggestCV.items.length > 0 && (
            <>
              <SplitLine heightMobile={24} heightDesktop={32} />
              <JobBoxSuggest
                title="Việc làm đề xuất theo CV"
                items={suggestCV.items}
                total={suggestCV.total}
                jobConfig={jobConfig}
                urlNextPage="/viec-lam-phu-hop"
              />
            </>
          )}
        </>
      )}

      {latestJobs?.items && latestJobs.items.length > 0 && (
        <>
          <SplitLine heightMobile={24} heightDesktop={32} />
          <JobBoxSuggest
            title="Việc làm mới nhất"
            items={latestJobs.items}
            total={latestJobs.total}
            jobConfig={jobConfig}
            urlNextPage="/tuyen-dung "
          />
        </>
      )}

      <SplitLine heightMobile={24} heightDesktop={32} />
      <CreateJobseekerHome
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />

      <SplitLine heightMobile={24} heightDesktop={32} />
      <SEO data={seo} isHome={true} />

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}

      {/* {isShowSuggestPosting && !isDateHasReward && (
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
      )} */}
    </>
  );
}
