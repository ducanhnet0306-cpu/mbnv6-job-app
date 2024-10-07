import query from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

const data = [
  {
    id: 1,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title:
      'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  },
  {
    id: 2,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title: 'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  },
  {
    id: 3,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title: 'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  },
  {
    id: 4,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title: 'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  },
  {
    id: 5,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title: 'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  },
  {
    id: 6,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title: 'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  },
  {
    id: 7,
    user_id: 123,
    location: 'Quận 11',
    district_id: 246,
    title: 'Cần Tuyển GẤP Nhân Viên Bán Hàng tạp hoá',
    price: 12000000,
    price_display: '9-12 triệu/ tháng',
    company_name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
    company_image: '/logo/vieclam.svg',
    url: 'https://winmart.vn',
    publish_display: '18/10/2023'
  }
];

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
    privateApi(`/listing/v1/classifieds/tracking-view`, method.post, p),
  addTrackingImpression: p =>
    privateApi(`/listing/v1/classifieds/tracking-impression`, method.post, p),
  addTrackingContact: p =>
    privateApi(`/listing/v1/classifieds/tracking-contact`, method.post, p),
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
  getClassifiedsRecruiting: p => {
    // privateApi(`/job/v1/classifieds/recruiting?${query.stringify(p)}`);
    return new Promise(resolve => resolve({ success: true, data: data }));
  }
};
