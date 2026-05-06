'use client';
import BannerListing from '@/components/banner-listing';
import { bannerDataSuitable } from '@/components/banner-listing/data';
import { Breadcrumb } from '@/components/common';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import { jobServices } from '@/services';
import { ClassifiedItem, ClassifiedList } from '@/types/listing.types';
import React, { useEffect, useState } from 'react';
import ListingPosting from '../viec-lam-tot-nhat/listing';
import { gaPageView } from '@/utils/ga-pageview';
import { trackingImpression } from '@/utils/listing';
import { gaPostItemEvent } from '@/utils/ga';
import { useRouter, useSearchParams } from 'next/navigation';
import { scrollToTopSmoothly } from '@/utils/common';
import { toast } from 'react-toastify';
import { useCommon, UseCommonType } from '@/hooks/use-common';
import BoxJobseekerJobSuitable from './box-jobseeker';
import RewardBadgeNotify from '@/components/home/reward-badge';
const trackingIds: number[] = [];

const SuitableJobClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams?.get('page') ?? '1';
  const [loading, setLoading] = useState(true);

  const {
    state: {
      common: {
        commonData: { cities, categories, jobConfig }
      },
      user: { self, authorized, jobseeker, loadingJobseeker }
    }
  } = useAppContext();
  const [classifiedList, setClassifiedList] = useState<ClassifiedList>({
    items: [],
    total: 0
  });
  const [detail, setDetail] = useState<ClassifiedItem | null>(null);
  const [currentPage, setCurrentPage] = useState(+page || 1);

  useCommon(UseCommonType.Cities);
  useCommon(UseCommonType.Categories);
  useCommon(UseCommonType.JobConfig);

  useEffect(() => {
    if (authorized && !loadingJobseeker) {
      if (jobseeker) {
        getSuggestCV(0, false, false);
      } else {
        router.push(Resources.pages.createJobseeker);
      }
    }
  }, [authorized, loadingJobseeker, jobseeker]);

  useEffect(() => {
    if (!self) return;
    gaPageView('Listing-Viec-Lam-Phu-Hop', null, self);
  }, [self]);

  useEffect(() => {
    let t = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(t);
  }, []);

  const onTrackingGA = (item: any, post_listing: string) => {
    gaPostItemEvent(
      'select_job',
      categories,
      item,
      post_listing,
      self,
      jobseeker
    );
  };

  const getSuggestCV = async (
    offset: number,
    isResp: boolean,
    isLoading: boolean
  ) => {
    scrollToTopSmoothly(0);
    if (isLoading) {
      setLoading(true);
    }
    const resp = await jobServices.getListSuggestCV({
      offset,
      limit: Constant.pagination.limit,
      is_listing: true,
      category_id: 2,
      subcategory_id: 3
    });
    if (resp.success) {
      setClassifiedList(resp.data);
    } else {
      if (!isResp) {
        setClassifiedList({ items: [], total: 0 });
      }
    }
    if (loading) {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
    if (isResp) {
      return {
        success: resp.success,
        message: resp?.error?.message
      };
    }
  };

  const onPageChange = async (newPage: number) => {
    if (newPage > 0 && newPage !== currentPage) {
      const offset = (newPage - 1) * Constant.pagination.limit;
      const resp = await getSuggestCV(offset, true, false);
      if (resp?.message) {
        toast.error(resp?.message);
      }
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="w-full mx-auto relative lg:max-w-[1140px] mb-10">
      <Breadcrumb
        data={[
          { url: '/', name: 'Trang chủ' },
          { url: Resources.pages.suggestJDs, name: 'Việc làm phù hợp' }
        ]}
      />
      <RewardBadgeNotify />
      <div className="flex flex-1 w-full min-w-0 gap-6 max-lg:flex-col max-lg:gap-4">
        <div className="w-full flex flex-col">
          <BannerListing data={bannerDataSuitable} />
          <div className="flex flex-1">
            <ListingPosting
              trackingIds={trackingIds}
              onTrackingGA={onTrackingGA}
              classifieds={classifiedList.items || []}
              total={classifiedList.total}
              jobConfig={jobConfig}
              categoryConfig={categories}
              activePage={currentPage}
              onPageChange={onPageChange}
              citiesConfig={cities}
              detail={detail}
              setDetail={setDetail}
              isHiddenJobseeker={true}
              hasLoadCard={true}
              loading={loading}
            />
          </div>
        </div>

        <div className="flex items-start min-w-[296px] w-[296px] max-lg:w-full  ">
          {jobseeker && <BoxJobseekerJobSuitable getSuggestCV={getSuggestCV} />}
        </div>
      </div>
    </div>
  );
};

export default SuitableJobClient;
