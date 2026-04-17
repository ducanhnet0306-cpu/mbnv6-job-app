import { getCache } from './cache';
import { publicApi } from './api';

const version = process.env.NEXT_PUBLIC_VERSION;

export const commonServices = {
  getFooter: () => {
    const url = `/job/v1/common/footer?v=${version}`;
    return getCache(url, () => publicApi(url));
  },
  getMenuConfig: () => {
    const url = `/listing/v1/common/config?v=${version}&site_id=3`;
    return getCache(url, () => publicApi(url));
  },
  getJobConfig: () => {
    const url = `/job/v1/common/config?v=${version}`;
    return getCache(url, () => publicApi(url));
  },
  getSitemap: p => {
    const type = p?.type || '';
    const url = `/listing/v1/common/sitemap?v=${version}&site_id=3${
      type ? `&type=${type}` : ''
    }`;
    return getCache(url, () => publicApi(url));
  }
};
