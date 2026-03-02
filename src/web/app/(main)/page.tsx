import { Constant } from '@/resources';
import {
  bannerServices,
  classifiedServices,
  filterServices,
  getApiResp,
  jobServices,
  orgServices,
  seoServices
} from '@/services';
import { getPopularSearches } from '@/components/home/search/data';
import HomeClient from '@/components/client/home/client';
import { Metadata } from 'next';
import { getMetadataSeo } from '@/components/common/seo/meta-data';

async function getPageData() {
  try {
    const filterValuesTask = getApiResp(filterServices.getFilterValues, {
      category_id: 2,
      subcategory_id: 3
    });
    const bannerTask = getApiResp(bannerServices.getBanners, {
      code: 'job-home'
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
        limit: 18
      }
    );

    const bestJobsTask = getApiResp(classifiedServices.getClassifieds, {
      offset: 0,
      sort: 0,
      job_sort: Constant.sort_type_latest,
      limit: 18,
      is_best: true,
      is_best_homepage: true
    });

    const latestJobTask = getApiResp(classifiedServices.getLatestJobs, {
      offset: 0,
      limit: 18
    });

    const [
      filterValues,
      banners,
      seo,
      organizations,
      latestEnterprises,
      bestJobs,
      latestJobs
    ] = await Promise.all([
      filterValuesTask,
      bannerTask,
      seoTask,
      organizationsTask,
      latestEnterpriseTask,
      bestJobsTask,
      latestJobTask
    ]);

    const quickJobs = filterValues?.links || [];

    return {
      quickJobs,
      banners,
      seo,
      organizations,
      popularSearches,
      latestEnterprises,
      bestJobs,
      latestJobs
    };
  } catch (error) {
    console.error(error);
    return { notfound: true };
  }
}

export default async function HomePage() {
  const pageData = await getPageData();
  return <HomeClient {...pageData} />;
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    // Get SEO data
    const respSeo = await getApiResp(seoServices.getHomeSeo, null);
    const seoData = { ...respSeo, onlyTitle: true };

    return getMetadataSeo(seoData);
  } catch (error) {
    console.error('Error generating metadata:', error);
    return getMetadataSeo();
  }
}

export const revalidate = 3600;
