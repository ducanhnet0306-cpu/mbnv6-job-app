import { Constant } from '@/resources';
import { publicApi } from './api';
import { getCache } from './cache';

export const bannerServices = {
  getBanners: p => {
    const url = `/cms/v1/banners/${Constant.siteId}/${p.code}`;
    return getCache(url, () => publicApi(url));
  },
  getBannerManageListing: p => {
    const url = `/cms/v1/banners/${Constant.siteId}/job-manage-listing`;
    return getCache(url, () => publicApi(url));
  }
};
