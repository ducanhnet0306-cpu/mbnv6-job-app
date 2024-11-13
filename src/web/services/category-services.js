/* eslint-disable react-hooks/rules-of-hooks */
import { publicApi } from './api';
import { getCache } from './cache';

export const categoryServices = {
  getConfig: () => {
    const url = '/job/v1/categories/config';
    return getCache(url, () => publicApi(url));
  },
  getCategories: p => publicApi(`/job/v1/categories`)
};
