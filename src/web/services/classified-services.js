import query from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';
import { Constant } from '@/resources';

const serviceSettings = {
  displays: [
    {
      service_id: Constant.serviceIds.display,
      name: 'Hiển thị tin',
      amount: '500/ngày',
      price: {
        id: 1,
        description: 'Miễn phí',
        discount: 0,
        quantity: 60,
        max_limit: 1,
        used: 0,
        is_free: true
      },
      prices: [
        {
          id: 1,
          description: 'Miễn phí',
          discount: 0,
          quantity: 60,
          max_limit: 1,
          used: 0,
          is_free: true
        },
        {
          id: 5,
          quantity: 60,
          description: '20.000đ',
          amount: 30000,
          discount: 0,
          discount_amount: 10000
        }
      ]
    }
  ],
  addons: [
    {
      service_id: Constant.serviceIds.topads,
      name: 'Tin TopAds',
      description:
        'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      image: '/images/buy-service/topads.png',
      amount: '20.000/ngày',
      final_amount: '12.000/ngày',
      price: {
        id: 1,
        quantity: 3,
        description: '60.000đ',
        discount: 0,
        amount: 60000,
        discount_amount: 0
      },
      prices: [
        {
          id: 1,
          quantity: 3,
          description: '60.000đ',
          discount: 0,
          amount: 60000,
          discount_amount: 0
        },
        {
          id: 2,
          quantity: 7,
          description: '126.000đ',
          discount: 10,
          amount: 140000,
          discount_amount: 14000
        },
        {
          id: 3,
          quantity: 15,
          description: '240.000đ',
          discount: 20,
          amount: 300000,
          discount_amount: 60000
        },
        {
          id: 4,
          quantity: 30,
          description: '300.000đ',
          discount: 50,
          amount: 600000,
          discount_amount: 300000
        }
      ]
    },
    {
      service_id: Constant.serviceIds.urgent,
      name: 'Tin Tuyển gấp',
      description:
        'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      image: '/images/buy-service/urgent.png',
      amount: '20.000/ngày',
      final_amount: '12.000/ngày',
      price: {
        id: 1,
        quantity: 3,
        description: '60.000đ',
        discount: 0,
        amount: 60000,
        discount_amount: 0
      },
      prices: [
        {
          id: 1,
          quantity: 3,
          description: '60.000đ',
          discount: 0,
          amount: 60000,
          discount_amount: 0
        },
        {
          id: 2,
          quantity: 7,
          description: '126.000đ',
          discount: 10,
          amount: 140000,
          discount_amount: 14000
        },
        {
          id: 3,
          quantity: 15,
          description: '240.000đ',
          discount: 20,
          amount: 300000,
          discount_amount: 60000
        },
        {
          id: 4,
          quantity: 30,
          description: '300.000đ',
          discount: 50,
          amount: 600000,
          discount_amount: 300000
        }
      ]
    }
  ],
  candidates: [
    {
      service_id: Constant.serviceIds.buyCandidate,
      name: 'Lượt xem hồ sơ',
      description: 'Mở khoá thông tin liên hệ hồ sơ ứng viên',
      image: '/images/buy-service/candidate.png',
      amount: '20.000/lượt',
      final_amount: '20.000/lượt',
      price: {
        id: 1,
        quantity: 5,
        description: '95.000đ',
        amount: 100000,
        discount: 5,
        discount_amount: 5000
      },
      show_prices: [
        {
          id: 1,
          quantity: 5,
          description: '95.000đ',
          amount: 100000,
          discount: 5,
          discount_amount: 5000
        },
        {
          id: 2,
          quantity: 10,
          description: '180.000đ',
          amount: 200000,
          discount: 10,
          discount_amount: 20000
        },
        {
          id: 3,
          quantity: 30,
          description: '510.000đ',
          amount: 600000,
          discount: 15,
          discount_amount: 90000
        }
      ],
      prices: [
        {
          id: 124,
          amount: 20000,
          quantity_from: 1,
          quantity_to: 4,
          discount: 0
        },
        {
          id: 78,
          service_id: 7001,
          amount: 20000.0,
          discount: 5,
          quantity_from: 5,
          quantity_to: 9
        },
        {
          id: 79,
          amount: 20000.0,
          discount: 10,
          quantity_from: 10,
          quantity_to: 29
        },
        {
          id: 80,
          amount: 20000.0,
          discount: 15,
          quantity_from: 30,
          quantity_to: 9999
        }
      ]
    }
  ]
};

const buyService = {
  id: 123,
  title: 'Test tin đăng mua dịch vụ', // thông tin tin đăng.
  datas: [
    { service_id: Constant.serviceIds.display, days: 7 },
    { service_id: Constant.serviceIds.topads, days: 3 },
    { service_id: Constant.serviceIds.urgent, days: 7 }
  ],
  is_expired: false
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
    const url = `/listing/v1/classifieds/special?site_id=3&${query.stringify(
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
  getServiceSetting: p =>
    //privateApi('/listing/v1/classifieds/job-service-setting', method.get),
    new Promise(r => r({ success: true, data: serviceSettings })),
  getBuyService: p => new Promise(r => r({ success: true, data: buyService }))
};
