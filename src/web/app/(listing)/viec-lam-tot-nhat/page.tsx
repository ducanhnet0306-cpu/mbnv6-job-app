import BestJobClient from '@/components/client/viec-lam-tot-nhat/client';
import { Constant } from '@/resources';
import {
  classifiedServices,
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig
} from '@/services';
import { CommonConfigData } from '@/types/config.types';
import { ClassifiedList, SearchParams } from '@/types/listing.types';
import { QuickLink } from '@/types/seo.types';
import { Metadata } from 'next';
import React from 'react';

export interface FiltersData {
  ds: { code: string; api: boolean };
  dependents?: number[];
  field: string;
  filter: boolean;
  group_name?: string;
  [key: string]: any;
}

export interface FilterConfigItem {
  filters?: FiltersData;
  [key: string]: any;
}

interface JobConfigItem {
  id: number;
  name: string;
  [key: string]: any;
}

export interface JobConfigType {
  job_sort: JobConfigItem[];
  [key: string]: JobConfigItem[];
}

interface ListingConfigProps {
  classified?: ClassifiedList;
  filterConfig: FilterConfigItem;
  jobConfig?: JobConfigType;
  quicklink?: QuickLink[];
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

async function getPageData(searchParams: SearchParams) {
  const commonConfig: CommonConfigData = await getCommonConfig();

  const { page, job_sort } = searchParams;
  let listingConfig: ListingConfigProps;
  const pageNo = Math.max(1, parseInt(page || '1'));
  const offset = Constant.pagination.limit * (pageNo - 1);

  const classifiedTask = getApiResp(classifiedServices.getClassifieds, {
    offset,
    job_sort: job_sort || Constant.sort_type_latest,
    limit: Constant.pagination.limit,
    is_best: true
  });
  const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
  const jobConfigTask = getApiResp(commonServices.getJobConfig, null);

  const quicklinkTask = getApiResp(classifiedServices.getQuickLinks, {
    category_id: 2,
    subcategory_id: 3
  });

  const [classified, filterConfig, jobConfig, quicklink] = await Promise.all([
    classifiedTask,
    filterConfigTask,
    jobConfigTask,
    quicklinkTask
  ]);

  listingConfig = {
    classified,
    filterConfig,
    jobConfig,
    quicklink
  };
  return {
    categoryConfig: commonConfig.categories,
    citiesConfig: commonConfig.cities,
    ...listingConfig
  };
}

export default async function Page({ searchParams }: PageProps) {
  const query = await searchParams;

  const pageData = await getPageData(query || {});
  return <BestJobClient {...pageData} />;
}

// ============= Metadata Generation =============

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Việc làm tốt nhất',
    description: 'Tìm việc làm tốt nhất'
  };
}

export const revalidate = 3600;
