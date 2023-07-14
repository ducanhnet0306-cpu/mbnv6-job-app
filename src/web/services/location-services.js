/* eslint-disable react-hooks/rules-of-hooks */
import { useApi, getApiUrl } from './api';
import { isBrowser, getBrowserCacheValue } from './cache';

const usePublicApi = () => {
  return useApi(getApiUrl('/listing'), false);
};

const usePrivateApi = () => {
  return useApi(getApiUrl('/listing'), true);
};

export const locationServices = {
  getCities: () => {
    if (isBrowser && Object.keys(window._cities || {}).length) {
      return { success: true, response: window._cities };
    }
    const url = '/v1/cities/config';
    return getBrowserCacheValue(url, () => usePublicApi().get(url));
  },
  getWard: (p) => {
    const url = `/v1/wards/${p.district_id}/by-parent`;
    return getBrowserCacheValue(url, () => usePublicApi().get(url));
  },
  getStreet: (p) => {
    const url = `/v1/streets/${p.district_id}/by-parent`;
    return getBrowserCacheValue(url, () => usePublicApi().get(url), 1000 * 60);
  },
  addStreet: (p) => usePrivateApi().post(`/v1/streets/add`, p),
};