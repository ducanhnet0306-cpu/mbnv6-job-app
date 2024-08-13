import query from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';
import { Constant } from '@/resources';

const serviceSetting = {
  display: {
    id: Constant.serviceIds.display,
    name: 'Hiển thị tin',
    price: { id: 2, quantity: 10, name: '10 ngày' },
    amount: 1000,
    prices: [
      {
        id: 1,
        name: 'Tin miễn phí (30 ngày)',
        discount: 0,
        quantity: 30,
        max_limit: 1,
        used: 1,
        is_free: true
      },
      {
        id: 2,
        quantity: 10,
        name: '10 ngày',
        amount: 1000,
        discount: 0,
        final_amount: 1000
      },
      {
        id: 3,
        quantity: 15,
        name: '15 ngày',
        amount: 1000,
        discount: 10,
        final_amount: 900
      },
      {
        id: 4,
        quantity: 30,
        name: '30 ngày',
        amount: 1000,
        discount: 20,
        final_amount: 800
      },
      {
        id: 5,
        quantity: 60,
        name: '60 ngày',
        amount: 1000,
        discount: 30,
        final_amount: 700
      },
      {
        id: 6,
        quantity: 90,
        name: '90 ngày',
        amount: 1000,
        discount: 50,
        final_amount: 500
      }
    ]
  },
  addons: [
    {
      id: Constant.serviceIds.topads,
      name: 'Tin TopAds',
      description:
        'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      image: '/images/buy-service/service-detail-topads.png',
      mobile_image: '/images/buy-service/service-detail-topads-mobile.png',
      price: {
        quantity: 7,
        description: '300.000đ',
        discount: 60,
        amount: 12000,
        final_amount: 12000
      },
      prices: [
        {
          quantity: 3,
          description: '270.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 7,
          description: '300.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 15,
          description: '400.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 30,
          description: '500.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 90,
          description: '600.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        }
      ]
    },
    {
      id: Constant.serviceIds.urgent,
      name: 'Tin Tuyển gấp',
      description:
        'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      image: '/images/buy-service/service-detail-topads.png',
      mobile_image: '/images/buy-service/service-detail-topads-mobile.png',
      price: {
        quantity: 7,
        description: '300.000đ',
        discount: 60,
        amount: 12000,
        final_amount: 12000
      },
      prices: [
        {
          quantity: 3,
          description: '270.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 7,
          description: '300.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 15,
          description: '400.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 30,
          description: '500.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        },
        {
          quantity: 90,
          description: '600.000đ',
          discount: 60,
          amount: 12000,
          final_amount: 12000
        }
      ]
    }
  ],
  candidates: [
    {
      id: Constant.serviceIds.buyCandidate,
      name: 'Lượt xem hồ sơ',
      description: 'Mở khoá thông tin liên hệ hồ sơ ứng viên',
      image: '/images/mua-dich-vu/candidate.png',
      mobile_image: '/images/mua-dich-vu/candidate-mobile.png',
      price: {
        id: 124,
        service_id: 7001,
        amount: 20000.0,
        discount: 0,
        discount_fixed: 0.0,
        quantity_from: 1,
        quantity_to: 4,
        unit_price: 20000.0,
        final_amount: 20000.0
      },
      prices: [
        {
          id: 124,
          amount: 20000.0,
          quantity_from: 1,
          quantity_to: 4,
          final_amount: 20000.0
        },
        {
          id: 78,
          service_id: 7001,
          amount: 20000.0,
          discount: 5,
          quantity_from: 5,
          quantity_to: 9,
          final_amount: 19000.0
        },
        {
          id: 79,
          amount: 20000.0,
          discount: 10,
          quantity_from: 10,
          quantity_to: 29,
          final_amount: 18000.0
        },
        {
          id: 80,
          amount: 20000.0,
          discount: 15,
          quantity_from: 30,
          quantity_to: 9999,
          final_amount: 17000.0
        }
      ]
    }
  ]
};

const buyService = {
  id: 123,
  title: 'Test tin đăng mua dịch vụ', // thông tin tin đăng.
  service_days: 7, // now -> service_end.
  topads_days: 3, // topads end -> service_end.
  urgent_days: 7, // tuyển gấp end -> service_end.
  required_buy_display: true // yêu cầu mua thêm hiển thị tin case service_days < 3.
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
    new Promise(r => r({ success: true, data: serviceSetting })),
  getBuyService: p => new Promise(r => r({ success: true, data: buyService }))
};
