/* eslint-disable react-hooks/rules-of-hooks */
import { isBrowser } from '@/utils/common';
import { publicApi } from './api';
import { getCache } from './cache';

export const categoryServices = {
  getConfig: () => {
    if (isBrowser && Object.keys(window._categories || {}).length) {
      return { success: true, response: window._categories };
    }
    const url = '/job/v1/categories/config';
    return getCache(url, () => publicApi(url));
  },
  getCategories: p => publicApi(`/job/v1/categories`)
};
