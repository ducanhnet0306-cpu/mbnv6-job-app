import { Constant } from '@/resources';
import {
  bannerServices,
  classifiedServices,
  filterServices,
  getApiResp,
  orgServices,
  seoServices
} from '@/services';
import { getPopularSearches } from '@/components/home/search/data';
import HomeClient from '@/components/client/home/client';
import { Metadata } from 'next';
import { getMetadataSeo } from '@/components/common/seo/meta-data';
import { Suspense } from 'react';

async function getPageData() {
  try {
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
      filterValues,
      banners,
      specialJobs,
      latestJobs,
      seo,
      organizations,
      latestEnterprises
    ] = await Promise.all([
      filterValuesTask,
      bannerTask,
      specialJobTask,
      latestJobTask,
      seoTask,
      organizationsTask,
      latestEnterpriseTask
    ]);

    const quickJobs = filterValues?.links || [];

    return {
      quickJobs,
      banners,
      specialJobs,
      latestJobs,
      seo,
      organizations,
      popularSearches,
      latestEnterprises
    };
  } catch (error) {
    console.error(error);
    return { notfound: true };
  }
}

export default async function HomePage() {
  const pageData = await getPageData();
  return (
    <Suspense fallback={null}>
      <HomeClient {...pageData} />
    </Suspense>
  );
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
