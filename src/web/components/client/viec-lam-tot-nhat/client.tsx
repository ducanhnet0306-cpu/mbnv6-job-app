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
import BannerListing from '@/components/banner-listing';
import RewardBadgeNotify from '@/components/home/reward-badge';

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
    if (!self) return;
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
      <RewardBadgeNotify />
      <div className="flex flex-col bg-white rounded-2xl max-lg:rounded-b-none">
        <BannerListing />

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
