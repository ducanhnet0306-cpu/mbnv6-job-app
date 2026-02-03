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
  // getBuyService: p =>
  //   privateApi(`/listing/v1/jobclassifieds/${p.id}/buy-service`, method.get),
  getBuyService: p => {
    return new Promise(resolve =>
      resolve({
        success: true,
        data: {
          id: 2773605,
          datas: [
            {
              service_id: 9032,
              quantity: 14
            },
            {
              service_id: 9016,
              quantity: 0
            },
            {
              service_id: 9008,
              quantity: 0
            },
            {
              service_id: 9004,
              quantity: 0
            },
            {
              service_id: 9002,
              quantity: 0
            },
            {
              service_id: 9001,
              quantity: 495
            },
            {
              service_id: 10016,
              quantity: 0
            },
            {
              service_id: 10008,
              quantity: 0
            },
            {
              service_id: 10004,
              quantity: 0
            },
            {
              service_id: 10002,
              quantity: 0
            },
            {
              service_id: 10001,
              quantity: 0
            }
          ],
          is_expired: false,
          is_staff: false,
          user_id: 4107,
          title: 'Tuyển nhân viên thu ngân cho tiệm bánh',
          url: '/viec-lam/ke-toan-quan-1-ho-chi-minh/tuyen-nhan-vien-thu-ngan-cho-tiem-banh-id2773605',
          price_display: 'Thỏa thuận',
          job_types: [5],
          location: 'Quận 1, TP.HCM',
          benefits: [
            'Tham gia BHXH, BHYT, BHTN.',
            'Lương tháng 13.',
            'Hưởng các phúc lợi đầy đủ: Chế độ phép năm, chế độ đi du lịch, tặng quà khi lễ, tết'
          ],
          org_id: 143,
          company_name:
            'Công ty TNHH MTV Xổ số điện toán Việt Nam (tên thương mại Vietlott)',
          company_image:
            'https://stagingcdn.muaban.net/orgs/2024/10/29/470/cfe147bc417a4025a5b77152627785f6.png',
          is_partner: false,
          recent_service: 0,
          is_second_free: true
        }
      })
    );
  },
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
