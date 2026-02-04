'use client';

import { Breadcrumb } from '@/components/common';
import { useAppContext } from '@/context';
import { useAsPath } from '@/hooks/use-as-path';
import { Constant, Resources } from '@/resources';
import { ClassifiedItem, ClassifiedList, Config } from '@/types/listing.types';
import { scrollToTopSmoothly } from '@/utils/common';
import { gaPostItemEvent } from '@/utils/ga';
import { gaPageView } from '@/utils/ga-pageview';
import { trackingImpression } from '@/utils/listing';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import queryString from 'query-string';
import React, { useEffect, useState } from 'react';
import Filters from './filters';
import {
  FilterConfigItem,
  FiltersData
} from '@/app/(listing)/viec-lam-tot-nhat/page';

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
  jobConfig?: Config;
  categoryConfig?: CategoryConfig;
  citiesConfig?: CitiesConfig;
}

const BestJobClient: React.FC<BestJobClientProps> = props => {
  const {
    classified,
    filterConfig = {},
    categoryConfig = {},
    citiesConfig = {},
    jobConfig = {}
  } = props;

  const {
    state: {
      user: { authorized, self, jobseeker },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const router = useRouter();
  const pathname = usePathname();
  const asPath = useAsPath();
  const searchParams = useSearchParams();
  const page = searchParams?.get('page') ?? '1';
  const jobSort = searchParams?.get('job_sort') || '0';

  const [classifiedList, setClassifiedList] = useState<ClassifiedList>(
    classified || { total: 0, items: [] }
  );
  const [detail, setDetail] = useState<ClassifiedItem | null>(null);
  const [currentPage, setCurrentPage] = useState(+page || 1);
  const [sortValue, setSortValue] = useState(
    parseInt(jobSort) || Constant.sort_type_latest
  );
  const [recordFilter, setRecordFilter] = useState<RecordFilterItem>({});
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');
  const [isTracking, setIsTracking] = useState(false);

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
      let newUrl = asPath;
      const asPathObject = queryString.parse(asPath?.split('?')[1]);
      if (Object.keys(asPathObject).length > 0) {
        newUrl = newUrl + `&page=${newPage}` + `&job_sort=${sortValue}`;
      } else {
        newUrl = newUrl + `?page=${newPage}` + `&job_sort=${sortValue}`;
      }
      router.push(newUrl, { scroll: false });
      scrollToTopSmoothly(500);
    }
  };

  const onTrackingGA = (item: any, post_listing: any) => {
    gaPostItemEvent(
      'select_job',
      categoryConfig,
      item,
      post_listing,
      self,
      jobseeker
    );
  };

  const onFilterChanged = (value: RecordFilterItem) => {
    setRecordFilter(value);
  };

  const isEmpty = classifiedList?.items?.length === 0;

  return (
    <div className="w-full mx-auto relative lg:max-w-[1136px]">
      <Breadcrumb
        data={[
          { url: '/', name: 'Trang chủ' },
          { url: Resources.pages.bestJobs, name: 'Việc làm tốt nhất' }
        ]}
      />
      <div className="flex flex-col bg-white rounded-2xl overflow-hidden">
        <div
          className="w-full h-[200px] relative px-6 py-8"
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

          <div className="flex flex-col gap-2 my-[14px]">
            <p className="text-[28px] font-semibold leading-[42px]">
              Việc làm tốt nhất
            </p>
            <p className="text-[15px] leading-[22.5px] mb-2">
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
                <p className="text-[12px] leading-[18px]">Phúc lợi tốt</p>
              </div>
              <div className="flex gap-1 items-center">
                <Image
                  src={'/icons/16/verify.svg'}
                  width={16}
                  height={16}
                  alt=""
                />
                <p className="text-[12px] leading-[18px]">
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
                <p className="text-[12px] leading-[18px]">Cơ hội ổn định</p>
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
      </div>
    </div>
  );
};

export default BestJobClient;
