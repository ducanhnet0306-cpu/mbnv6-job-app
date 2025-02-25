import queryString from 'query-string';
import { publicApi } from './api';
import { getCache } from './cache';
import { defaultValueCandidate } from '@/components/candidates-listing/data';

export const filterServices = {
  getFilterConfig: p => {
    const url = `/job/v1/filters/config`;
    return getCache(url, () => publicApi(url));
  },
  getFilterValues: p => {
    const url = `/listing/v1/jobfilters/values?${queryString.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  getFilterValuesCandidates: p => {
    const url = `/listing/v1/jobfilters/values?${queryString.stringify(p)}`;

    const response = { success: true, data: { ...VALUES_CANDIDATE } };
    return getCache(url, () => ({ ...response }));
  }
};

const VALUES_CANDIDATE = {
  url: '/dashboard/ung-vien',
  sub_url: '',
  query: '',
  key: 'f57ebd8b8e2a7fb854cccd0e68a8de85',
  key_query: 'f57ebd8b8e2a7fb854cccd0e68a8de85',
  key_breadcrumb: '5613e70170de49cd3d52be47ad9b91bf',
  filters: { ...defaultValueCandidate, city_id: 30 },
  breadcrumbs: [
    {
      url: '/',
      name: 'Trang chủ'
    },
    {
      url: '/dashboard/unng-vien',
      name: 'Ứng viên'
    }
  ],
  link: []
};
