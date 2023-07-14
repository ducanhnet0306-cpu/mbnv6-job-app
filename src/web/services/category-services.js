/* eslint-disable react-hooks/rules-of-hooks */
import { useApi, getApiUrl } from "./api";
import { isBrowser, getBrowserCacheValue } from './cache';

const usePublicApi = () => {
  return useApi(getApiUrl('/listing'), false);
};

export const categoryServices = {
  getByParent: (p) => usePublicApi().get(`/v1/categories/${p.id}/by-parent`),
  getConfig: (p) => {
    if (isBrowser && Object.keys(window._categories || {}).length) {
      return { success: true, response:  window._categories };
    }
    const url = '/v1/categories/config';
    return getBrowserCacheValue(url, () => usePublicApi().get(url));
  }
};
