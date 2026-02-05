'use client';

import { Breadcrumb } from '@/components/common';
import { useAppContext } from '@/context';
import { useAsPath } from '@/hooks/use-as-path';
import { Constant, Resources } from '@/resources';
import { ClassifiedItem, ClassifiedList } from '@/types/listing.types';
import { scrollToTopSmoothly } from '@/utils/common';
import { gaPostItemEvent } from '@/utils/ga';
import { gaPageView } from '@/utils/ga-pageview';
import { trackingContact, trackingImpression } from '@/utils/listing';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Filters from './filters';
import {
  FilterConfigItem,
  JobConfigType
} from '@/app/(listing)/viec-lam-tot-nhat/page';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';
import ListingPosting from './listing';
import LoginPopup from '@/components/common/login-popup';
import { QuickLink } from '@/types/seo.types';

const trackingIds: number[] = [];

interface CategoryConfig {
  [key: string]: any;
}

interface CitiesConfig {
  [key: string]: any;
}

export interface RecordFilterItem {
  [key: string]: any;
}

interface BestJobClientProps {
  classified?: ClassifiedList;
  filterConfig: FilterConfigItem;
  jobConfig?: JobConfigType;
  categoryConfig?: CategoryConfig;
  citiesConfig?: CitiesConfig;
  quicklink?: QuickLink[];
}

const BestJobClient: React.FC<BestJobClientProps> = props => {
  const {
    classified,
    filterConfig = {},
    categoryConfig = {},
    citiesConfig = {},
    jobConfig,
    quicklink
  } = props;

  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();

  const pathname = usePathname();
  const asPath = useAsPath();
  const searchParams = useSearchParams();
  const page = searchParams?.get('page') ?? '1';

  const [classifiedList, setClassifiedList] = useState<ClassifiedList>(
    classified || { total: 0, items: [] }
  );
  const [detail, setDetail] = useState<ClassifiedItem | null>(null);
  const [currentPage, setCurrentPage] = useState(+page || 1);
  const [sortValue, setSortValue] = useState(Constant.sort_type_latest);
  const [recordFilter, setRecordFilter] = useState<RecordFilterItem>({
    job_sort: Constant.sort_type_latest
  });
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [quickLinks, setQuickLinks] = useState(quicklink);

  /**------------------------Effects------------------------- */

  useEffect(() => {
    gaPageView('Listing-Viec-Lam-Tot-Nhat', null, self);
  }, [self]);

  useEffect(() => {
    let t = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    classified && setClassifiedList(classified);
    setDetail(null);
    setQuickLinks(quicklink);
  }, [classified]);

  useEffect(() => {
    classified && setClassifiedList(classified);
    const pageUpdate = Math.max(1, +page);
    if (pageUpdate !== currentPage) {
      setDetail(null);
      setCurrentPage(pageUpdate);
    }
  }, [asPath]);

  // Cờ này để tắt popup giới thiệu ứng tuyển tự động
  // Chỉ hiện 1 lần trong phiên đăng nhập của user
  useEffect(() => {
    return () => {
      sessionStorage.setItem(
        Constant.storageKey.hidden_auto_apply + '_' + pathname,
        'true'
      );
    };
  }, []);

  /**------------------------Functions------------------------- */

  const onPageChange = async (newPage: number) => {
    if (newPage > 0 && newPage !== currentPage) {
      const resp = await classifiedServices.getClassifieds({
        ...recordFilter,
        offset: (newPage - 1) * Constant.pagination.limit,
        limit: Constant.pagination.limit,
        is_best: true
      });

      if (resp.success) {
        setClassifiedList(resp.data);
      } else {
        toast.error(resp.error.message);
      }
      setCurrentPage(newPage);
      scrollToTopSmoothly(500);
    }
  };

  const onTrackingGA = (item: any, post_listing: string) => {
    gaPostItemEvent(
      'select_job',
      categoryConfig,
      item,
      post_listing,
      self,
      jobseeker
    );
  };

  const onFilterChanged = async (value: RecordFilterItem) => {
    setRecordFilter(value);
    setDetail(null);

    const resp = await classifiedServices.getClassifieds({
      ...value,
      offset: 0,
      limit: Constant.pagination.limit,
      is_best: true
    });

    if (resp.success) {
      setClassifiedList(resp.data);
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <div className="w-full mx-auto relative lg:max-w-[1140px] mb-10">
      <Breadcrumb
        data={[
          { url: '/', name: 'Trang chủ' },
          { url: Resources.pages.bestJobs, name: 'Việc làm tốt nhất' }
        ]}
      />
      <div className="flex flex-col bg-white rounded-2xl">
        <div
          className="w-full lg:h-[200px] relative p-4 lg:px-6 lg:py-8 rounded-ss-2xl rounded-se-2xl"
          style={{
            background:
              'linear-gradient(339deg, rgba(255,255,255,0) -7.63%, rgba(255,243,198,0.31) 53.86%, #FFEDAB 143.19%), #ECFAFF'
          }}
        >
          <Image
            src={'/images/banner/banner-best-job.png'}
            width={344}
            height={200}
            alt=""
            quality={100}
            priority
            className="object-cover absolute top-0 right-[48px] hidden lg:block"
          />

          <div className="flex flex-col gap-2 lg:my-[14px]">
            <p className="text-[18px] lg:text-[28px] font-semibold leading-[27px] lg:leading-[42px]">
              Việc làm tốt nhất
            </p>
            <p className="text-[12px] leading-[18px] lg:text-[15px] lg:leading-[22.5px] mb-2">
              Tìm kiếm công việc tốt nhất từ những cơ hội việc làm nổi bật trên
              Vieclam.net
            </p>
            <div className="flex gap-4 items-center">
              <div className="flex gap-1 items-center">
                <Image
                  src={'/icons/16/verify.svg'}
                  width={16}
                  height={16}
                  alt=""
                />
                <p className="text-[10px] lg:text-[12px] leading-[18px]">
                  Phúc lợi tốt
                </p>
              </div>
              <div className="flex gap-1 items-center">
                <Image
                  src={'/icons/16/verify.svg'}
                  width={16}
                  height={16}
                  alt=""
                />
                <p className="text-[10px] lg:text-[12px] leading-[18px]">
                  Môi trường chuyên nghiệp
                </p>
              </div>
              <div className="flex gap-1 items-center">
                <Image
                  src={'/icons/16/verify.svg'}
                  width={16}
                  height={16}
                  alt=""
                />
                <p className="text-[10px] lg:text-[12px] leading-[18px]">
                  Cơ hội ổn định
                </p>
              </div>
            </div>
          </div>
        </div>

        <Filters
          filterConfig={filterConfig}
          setRecordFilter={onFilterChanged}
          recordFilter={recordFilter}
          sortValue={sortValue}
          setSortValue={setSortValue}
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
        />

        <ListingPosting
          trackingIds={trackingIds}
          onTrackingGA={onTrackingGA}
          classifieds={classifiedList.items || []}
          total={classifiedList.total}
          jobConfig={jobConfig}
          detail={detail}
          setDetail={setDetail}
          categoryConfig={categoryConfig}
          activePage={currentPage}
          onPageChange={onPageChange}
          citiesConfig={citiesConfig}
          setOpenLogin={setOpenLogin}
          setStep={setStep}
          setReturnUrl={setReturnUrl}
          setIsTracking={setIsTracking}
          quickLinks={quickLinks}
        />
      </div>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
          isTracking={isTracking}
          tracking={() =>
            trackingContact(
              detail?.id,
              detail?.user_id,
              Constant.tracking_contact_type.chat
            )
          }
        />
      )}
    </div>
  );
};

export default BestJobClient;
