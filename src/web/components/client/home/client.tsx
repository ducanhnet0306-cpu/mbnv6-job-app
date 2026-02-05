'use client';

import { SplitLine } from '@/components/common';
import { Constant, Resources } from '@/resources';
import { classifiedServices, getApiResp, jobServices } from '@/services';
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
import Recruiter from '@/components/home/recruiter';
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
import LatestJob from '@/components/home/latest-job';
import JobBoxSuggest from '@/components/home/job-box/suggest';
import { ClassifiedList } from '@/types/listing.types';

const LoginPopup = dynamic(() => import('@/components/common/login-popup'), {
  ssr: false
});

interface JobItem {
  id: string | number;
  title: string;
  org?: { id: number; is_partner: boolean; org_level: number };
  category_id?: string | number;
  category_ids?: number[];
  url?: string;
  city_id?: number;
  district_id?: number;
  covers?: string[];
  is_company?: boolean;
  is_expired?: boolean;
  job_sort?: number;
  job_types?: number[];
  location?: string;
  price?: number;
  price_display?: string;
  publish_at?: string;
  publish_display?: string;
  service_end?: string;
  service_id?: number;
  service_ids?: number[];
  site_id?: number;
  sort?: number;
  subcategory_id?: number;
  total_images?: number;
  user_id?: number;
  company_image?: string;
  company_name?: string;
  [key: string]: any;
}

interface JobList {
  items: JobItem[];
  total: number;
  [key: string]: any;
}

interface Organization {
  id: string | number;
  name: string;
  logo?: string;
  slug?: string;
  [key: string]: any;
}

interface OrganizationList {
  items: Organization[];
  total: number;
  [key: string]: any;
}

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
    latestJobs
  } = props;

  loadFavoriteClassifieds();
  loadFavoriteCandidates();

  const router = useRouter();

  const {
    state: {
      common: {
        commonData: { cities, categories, jobConfig }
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
    gaPageView('Home', null, self);
  }, [self]);

  useEffect(() => {
    const timer = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(timer);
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
    console.log('resp >>', resp);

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

      <TopHomeContent
        banners={banners || []}
        citiesConfig={cities || {}}
        popularSearches={popularSearches || ([] as PopularSearch[])}
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
        quickJobs={quickJobs || []}
      />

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

      <SplitLine heightMobile={24} heightDesktop={32} />
      {!jobseeker ? (
        <ProposedJob
          setOpenLogin={setOpenLogin}
          setStep={setStep}
          setReturnUrl={setReturnUrl}
        />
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
                urlNextPage="/viec-lam-tot-nhat"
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
            urlNextPage="/viec-lam-tot-nhat"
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
}

const DATA_TEST = {
  total: 259,
  items: [
    {
      id: 2773819,
      user_id: 3082,
      city_id: 9,
      district_id: 136,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 15],
      is_company: false,
      job_types: [15],
      title: 'Bạn đang muốn tuyển dụng vị trí nào?',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-an-ninh-bao-ve-tai-thi-xa-ben-cat-binh-duong/ban-dang-muon-tuyen-dung-vi-tri-nao-id2773819',
      service_id: 0,
      service_ids: [9032, 10002, 10004, 10016],
      publish_at: '2026-02-04T14:05:51+07:00',
      publish_display: 'Hôm qua',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Thị Xã Bến Cát, Bình Dương',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 607,
      sort: 26020561980001,
      job_sort: 0,
      is_expired: false,
      tracked: true
    },
    {
      id: 2326,
      user_id: 4224,
      city_id: 30,
      district_id: 380,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 3013],
      is_company: false,
      job_types: [3013],
      title:
        'Tuyển Thợ Điện Điều Khiển Tự Động, Thợ Tiện, Thợ Hàn Inox, Thợ Nguội',
      covers: [
        'https://stagingcdn.muaban.net/images/thumb-md/2024/04/09/597/07d98c0fb7ae46b7b4d089e50489a68f.jpg'
      ],
      total_images: 1,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/viec-lam/tho-dien-quan-tan-phu-ho-chi-minh/tuyen-tho-dien-dieu-khien-tu-dong-tho-tien-tho-han-inox-tho-nguoi-id2326',
      service_id: 16,
      service_ids: [16],
      publish_at: '2026-02-05T09:42:20+07:00',
      publish_display: '1 giờ trước',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Tân Phú, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 602,
      sort: 26020560990942,
      job_sort: 0,
      is_expired: false,
      tracked: true
    },
    {
      id: 2524,
      user_id: 15721,
      city_id: 30,
      district_id: 363,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 2583],
      is_company: false,
      job_types: [2583],
      title:
        'Your skills and experience Must:  More than 2 years experience as a le',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-marketing-pr-quang-cao-tai-quan-1-ho-chi-minh/your-skills-and-experience-must-more-than-2-years-experience-as-a-le-id2524',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-02-04T19:19:12+07:00',
      publish_display: 'Hôm qua',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 1, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 602,
      sort: 26020560980025,
      job_sort: 0,
      is_expired: false,
      tracked: true
    },
    {
      id: 2773960,
      user_id: 3082,
      city_id: 15,
      district_id: 197,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 179],
      is_company: false,
      job_types: [179],
      title: 'CỬA HÀNG TỔNG HỢP CẦN BỔ SUNG NHÂN VIÊN BÁN HÀNG TẾT',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-cac-nganh-nghe-khac-tai-quan-thanh-khe-da-nang/cua-hang-tong-hop-can-bo-sung-nhan-vien-ban-hang-tet-id2773960',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-02-04T08:19:36.729+07:00',
      publish_display: 'Hôm qua',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Thanh Khê, Đà Nẵng',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 605,
      sort: 26020560980014,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2525,
      user_id: 15715,
      city_id: 30,
      district_id: 363,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 2583],
      is_company: false,
      job_types: [2583],
      title:
        'Job description Tham gia phát triển các sản phẩm product. Thiết kế và ',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-marketing-pr-quang-cao-tai-quan-1-ho-chi-minh/job-description-tham-gia-phat-trien-cac-san-pham-product-thiet-ke-va-id2525',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-02-04T20:08:32+07:00',
      publish_display: 'Hôm qua',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 1, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 603,
      sort: 26020560980008,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2381,
      user_id: 15641,
      city_id: 30,
      district_id: 363,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 2583],
      is_company: false,
      job_types: [2583],
      title:
        'LG Electronics Development Vietnam (LGEDV) LGEDV was started in May 20',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-marketing-pr-quang-cao-tai-quan-1-ho-chi-minh/lg-electronics-development-vietnam-lgedv-lgedv-was-started-in-may-20-id2381',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-02-04T13:57:45+07:00',
      publish_display: 'Hôm qua',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 1, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 601,
      sort: 26020560980005,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2773940,
      user_id: 4107,
      city_id: 30,
      district_id: 363,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 14],
      is_company: true,
      job_types: [14],
      title:
        '📣 TUYỂN DỤNG NHÂN VIÊN BÁN HÀNG TẾT– LƯƠNG 9.800.000đ  Cửa hàng bách ',
      covers: [
        'https://stagingcdn.muaban.net/images/thumb-md/2025/12/30/449/f06deac4260f43d68ac8a528a40ae011.jpg'
      ],
      total_images: 1,
      price: 7000000,
      price_display: 'Từ 7 triệu/tháng',
      url: '/tuyen-dung-ban-hang-tai-quan-1-ho-chi-minh/tuyen-dung-nhan-vien-ban-hang-tet-luong-9-800-000d-cua-hang-bach-id2773940',
      service_id: 0,
      service_ids: [9032],
      publish_at: '2026-02-04T11:32:07+07:00',
      publish_display: 'Hôm qua',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 1, TP.HCM',
      company_name:
        'Công ty TNHH MTV Xổ số điện toán Việt Nam (tên thương mại Vietlott)',
      company_image:
        'https://stagingcdn.muaban.net/orgs/2024/10/29/470/cfe147bc417a4025a5b77152627785f6.png',
      is_partner: false,
      org_id: 143,
      org_level: 3,
      experience: 607,
      sort: 26020560980002,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2773803,
      user_id: 15698,
      city_id: 30,
      district_id: 363,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 11],
      is_company: true,
      job_types: [11],
      title: ' Việc làm / Việc tìm người Test Flow Thanh Toán',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-kinh-doanh-tai-quan-1-ho-chi-minh/viec-lam-viec-tim-nguoi-test-flow-thanh-toan-id2773803',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-02-02T09:49:44.114+07:00',
      publish_display: '02/02/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 1, TP.HCM',
      company_name: 'MB Bank ',
      company_image:
        'https://stagingcdn.muaban.net/orgs/2024/10/30/173/2de5623d956d47cdbb23c9d2ee23b87f.png',
      is_partner: false,
      org_id: 155,
      org_level: 3,
      experience: 607,
      sort: 26020560960013,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2774040,
      user_id: 14891,
      city_id: 15,
      district_id: 196,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 4009],
      is_company: false,
      job_types: [4009],
      title:
        'Nhấp vào ô phía dưới để tải lên hình ảnh, bạn có thể tải lên tối đa 30',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-buong-phong-tai-quan-son-tra-da-nang/nhap-vao-o-phia-duoi-de-tai-len-hinh-anh-ban-co-the-tai-len-toi-da-30-id2774040',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-02-02T17:07:09.719+07:00',
      publish_display: '02/02/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Sơn Trà, Đà Nẵng',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 603,
      sort: 26020560960001,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2404,
      user_id: 15661,
      city_id: 1,
      district_id: 72,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 3006],
      is_company: false,
      job_types: [3006],
      title: 'Follow us to stay up to date with the latest job vacancies!',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/viec-lam/thu-ky-huyen-thoai-son-an-giang/follow-us-to-stay-up-to-date-with-the-latest-job-vacancies-id2404',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-01-30T15:21:47.929+07:00',
      publish_display: '30/01/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Huyện Thoại Sơn, An Giang',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 605,
      sort: 26020560930018,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2773604,
      user_id: 3082,
      city_id: 28,
      district_id: 349,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 4009],
      is_company: false,
      job_types: [4009],
      title:
        'bạn có thể tải lên tối đa 30 ảnh, mỗi ảnh tối đa 6bạn có thể tải lên t',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-buong-phong-tai-quan-le-chan-hai-phong/ban-co-the-tai-len-toi-da-30-anh-moi-anh-toi-da-6ban-co-the-tai-len-t-id2773604',
      service_id: 0,
      service_ids: [16],
      publish_at: '2026-01-20T11:04:41.856+07:00',
      publish_display: '20/01/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Lê Chân, Hải Phòng',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 603,
      sort: 26020560830002,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2137,
      user_id: 3082,
      city_id: 28,
      district_id: 346,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 2583],
      is_company: false,
      job_types: [2583],
      title:
        'Phóng Viên/ Biên Dịch Viên - Tại Hồ Chí Minh/Hà Nội - Thu Nhập Hấp Dẫn',
      covers: [
        'https://stagingcdn.muaban.net/images/thumb-md/2025/04/17/567/9269580b4a4c40538ab870aad93030de.jpg',
        'https://stagingcdn.muaban.net/images/thumb-md/2025/05/20/243/33477527685547de8a4b55c9fb61e3be.jpg',
        'https://stagingcdn.muaban.net/images/thumb-md/2025/05/20/242/9f4bb7dd59e745fb9b4e41540a7e9ee9.jpg',
        'https://stagingcdn.muaban.net/images/thumb-md/2025/05/20/249/2d9ac9ebe9af415d854242f5346b784d.jpg'
      ],
      total_images: 4,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-marketing-pr-quang-cao-tai-quan-hai-an-hai-phong/phong-vien-bien-dich-vien-tai-ho-chi-minh-ha-noi-thu-nhap-hap-dan-id2137',
      service_id: 0,
      service_ids: [16],
      publish_at: '2025-12-10T15:27:54.018+07:00',
      publish_display: '10/12/2025',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Hải An, Hải Phòng',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 604,
      sort: 26020560420028,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2773958,
      user_id: 3082,
      city_id: 15,
      district_id: 196,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 179],
      is_company: false,
      job_types: [179],
      title:
        '📣 TUYỂN DỤNG NHÂN VIÊN BÁN HÀNG TẾT– LƯƠNG 11000000đ Cửa hàng bách',
      covers: [
        'https://stagingcdn.muaban.net/images/thumb-md/2026/01/07/177/effaf6c966d14420a706e9a372b947e7.jpg'
      ],
      total_images: 1,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-cac-nganh-nghe-khac-tai-quan-son-tra-da-nang/tuyen-dung-nhan-vien-ban-hang-tet-luong-11000000d-cua-hang-bach-id2773958',
      service_id: 8,
      service_ids: [8],
      publish_at: '2026-02-05T08:18:34.396+07:00',
      publish_display: '2 giờ trước',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Sơn Trà, Đà Nẵng',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 607,
      sort: 26020550990818,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 3590,
      user_id: 3082,
      city_id: 28,
      district_id: 349,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 14],
      is_company: false,
      job_types: [14],
      title: 'Tin đăng dvTin đăng dvTin đăng dvTin đăng dv',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-ban-hang-tai-quan-le-chan-hai-phong/dang-tai-anh-that-la-cach-tang-do-tin-cay-de-de-dang-giao-dich-id3590',
      service_id: 0,
      service_ids: [8],
      publish_at: '2026-02-01T14:35:25.568+07:00',
      publish_display: '01/02/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Lê Chân, Hải Phòng',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 605,
      sort: 26020550950008,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2772933,
      user_id: 16155,
      city_id: 28,
      district_id: 348,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 3037],
      is_company: true,
      job_types: [3037],
      title: 'bạn có thể tải lên tối đa 30 ảnh, mỗi ảnh tối đa 6MB.',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-cong-nhan-tai-quan-kien-an-hai-phong/ban-co-the-tai-len-toi-da-30-anh-moi-anh-toi-da-6mb-id2772933',
      service_id: 0,
      service_ids: [8],
      publish_at: '2026-01-30T15:58:12.423+07:00',
      publish_display: '30/01/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận Kiến An, Hải Phòng',
      company_name: 'MBN MBN 4',
      company_image:
        'https://stagingcdn.muaban.net/orgs/2025/07/02/213/7563412a07dc4f3497f7a7b00f495ce0.jpeg',
      is_partner: true,
      org_id: 319,
      org_level: 3,
      experience: 603,
      sort: 26020550930014,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2773781,
      user_id: 16048,
      city_id: 30,
      district_id: 368,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 184],
      is_company: false,
      job_types: [184],
      title: 'Tuyển thợ cắt tóc số lượng lớn',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-cat-toc-goi-dau-lam-mong-tai-quan-3-ho-chi-minh/tuyen-tho-cat-toc-so-luong-lon-id2773781',
      service_id: 0,
      service_ids: [8],
      publish_at: '2025-12-08T15:39:08+07:00',
      publish_display: '08/12/2025',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 3, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 604,
      sort: 26020550400008,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 2773853,
      user_id: 16274,
      city_id: 30,
      district_id: 363,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 14],
      is_company: false,
      job_types: [14],
      title:
        'AKIVO has a global presence with over 4,000 channel partners in 140+ c',
      total_images: 0,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-ban-hang-tai-quan-1-ho-chi-minh/akivo-has-a-global-presence-with-over-4-000-channel-partners-in-140-c-id2773853',
      service_id: 4,
      service_ids: [4],
      publish_at: '2026-02-05T10:08:52+07:00',
      publish_display: '56 phút trước',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 1, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 607,
      sort: 26020540991008,
      job_sort: 0,
      is_expired: false
    },
    {
      id: 4217,
      user_id: 15454,
      city_id: 30,
      district_id: 371,
      category_id: 2,
      subcategory_id: 3,
      category_ids: [2, 3, 18],
      is_company: false,
      job_types: [18],
      title: 'Ai là nữ bếp trưởng xin liên hệ hẹ hẹ hẹ',
      covers: [
        'https://stagingcdn.muaban.net/images/thumb-md/2025/06/05/010/9ea38c52d99d41998e55c05cda1b6ec5.jpg'
      ],
      total_images: 4,
      price: 0,
      price_display: 'Thỏa thuận',
      url: '/tuyen-dung-bep-pha-che-tai-quan-6-ho-chi-minh/ai-la-nu-bep-truong-xin-lien-he-he-he-he-id4217',
      service_id: 0,
      service_ids: [4],
      publish_at: '2026-02-02T11:10:36.685+07:00',
      publish_display: '02/02/2026',
      service_end: '0001-01-01T07:06:00+07:06',
      location: 'Quận 6, TP.HCM',
      is_partner: false,
      org_id: 0,
      org_level: 0,
      experience: 604,
      sort: 26020540960028,
      job_sort: 0,
      is_expired: false
    }
  ],
  url: '/ung-vien'
};
