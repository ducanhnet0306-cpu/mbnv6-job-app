import query from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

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
  getLatestJobs: p => {
    const url = `/job/v1/classifieds/latest?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  getApplied: p =>
    privateApi(`/job/v1/classifieds/applied-listing?${query.stringify(p)}`),
  getProfile: p => publicApi(`/listing/v1/users/${p.id}/profile`),
  addTrackingView: p =>
    privateApi(`/listing/v1/classifieds/tracking-view`, method.post, {
      ...p,
      site_id: 3
    }),
  addTrackingImpression: p =>
    privateApi(`/listing/v1/classifieds/tracking-impression`, method.post, p),
  addTrackingContact: p =>
    privateApi(`/listing/v1/classifieds/tracking-contact`, method.post, {
      ...p,
      site_id: 3
    }),
  getBuyService: p =>
    privateApi(`/listing/v1/jobclassifieds/${p.id}/buy-service`, method.get),
  putClassified: p =>
    privateApi(`/listing/v1/classifieds/${p.id}`, method.put, p),
  postClassified: (p, user_id) =>
    privateApi(
      `/listing/v1/classifieds${user_id ? `?user_id=${user_id}` : ''}`,
      method.post,
      p
    ),
  getEdit: p => privateApi(`/listing/v1/classifieds/${p.id}/edit`),
  // Các việc làm đang tuyển của doanh nghiệp
  getClassifiedsRecruiting: p =>
    privateApi(
      `/job/v1/classifieds/organization-recruiting?${query.stringify(p)}`
    ),
  showPhone: p => privateApi('/listing/v1/phone/show', method.post, p),
  getLatestEnterprise: p => {
    const url = `/job/v1/classifieds/enterprise?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  postingCheckBlock: p =>
    privateApi(`/listing/v1/classifieds/posting-check-block`, method.post, p),
  editCheckBlock: p =>
    privateApi(`/listing/v1/classifieds/edit-check-block`, method.post, p)
};
