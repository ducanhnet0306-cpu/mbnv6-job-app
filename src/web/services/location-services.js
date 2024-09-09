/* eslint-disable react-hooks/rules-of-hooks */
import { getCache } from './cache';
import { method, privateApi, publicApi } from './api';
import { isBrowser } from '@/utils/common';

export const locationServices = {
  getCities: () => {
    if (isBrowser && Object.keys(window._cities || {}).length) {
      return { success: true, response: window._cities };
    }
    const url = '/job/v1/cities/config';
    return getCache(url, () => publicApi(url));
  },
  addStreet: p => privateApi(`/listing/v1/streets/add`, method.post, p)
};
