import { publicApi } from './api';
import { getCache } from './cache';

export const bannerServices = {
  getBanners: p => {
    const url = `/job/v1/banners/${p.code}/by-code`;
    return getCache(url, () => publicApi(url));
  }
};
