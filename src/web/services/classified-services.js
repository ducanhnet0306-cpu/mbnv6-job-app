import query from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';
import { Constant } from '@/resources';

const buyService = {
  id: 123,
  title: 'Test tin đăng mua dịch vụ', // thông tin tin đăng.
  datas: [
    { service_id: Constant.serviceIds.display, quantity: 7 },
    { service_id: Constant.serviceIds.topads, quantity: 3 },
    { service_id: Constant.serviceIds.urgent, quantity: 7 }
  ],
  is_expired: false,
  is_staff: true,
  user_id: 1015,
  mac: 'abc'
};

export const classifiedServices = {
  getQuickLinks: p => {
    const url = `/job/v1/classifieds/quicklinks?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  getClassifieds: p => {
    const url = `/job/v1/classifieds/listing?${query.stringify(p, {
      encode: false
    })}`;
    return getCache(url, () => publicApi(url));
  },
  getSpecials: p => {
    const url = `/listing/v1/jobclassifieds/topads?site_id=3&${query.stringify(
      p
    )}`;
    return getCache(url, () => publicApi(url));
  },
  getDetail: p => {
    const url = `/listing/v1/classifieds/${p.id}/job`;
    return getCache(url, () => publicApi(url));
  },
  getSimilars: p => {
    const url = `/job/v1/classifieds/similar?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  getSimilarsJob: p => {
    const url = `/job/v1/classifieds/suggest?${query.stringify(p)}`;
    return getCache(url, () => privateApi(url));
  },
  getLatestJobs: () => {
    const url = `/job/v1/classifieds/latest`;
    return getCache(url, () => publicApi(url));
  },
  getApplied: p =>
    privateApi(`/job/v1/classifieds/applied-listing?${query.stringify(p)}`),
  getProfile: p => publicApi(`/listing/v1/users/${p.id}/profile`),
  addTrackingView: p =>
    privateApi(`/listing/v1/classifieds/tracking-view`, method.post, p),
  addTrackingImpression: p =>
    privateApi(`/listing/v1/classifieds/tracking-impression`, method.post, p),
  addTrackingContact: p =>
    privateApi(`/listing/v1/classifieds/tracking-contact`, method.post, p),
  getBuyService: p =>
    //    privateApi(`/listing/v1/jobclassified/${p.id}/buy-service`, method.get),

    new Promise(r => r({ success: true, data: buyService }))
};
