import { Constant } from '@/resources';
import { method, privateApi } from './api';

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
          description: '30.000đ',
          amount: 30000,
          discount: 0,
          discount_amount: 0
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
      display_amount: '12.000/ngày',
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
      display_amount: '12.000/ngày',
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
  id_paid: false,
  expired_service_ids: [7016],
  message: 'có dịch vụ hết hạn'
};

export const serviceServices = {
  getServiceSetting: p =>
    //privateApi(`/listing/v1/jobservices/settings/${p.id}?${p.category_id}`, method.get),
    new Promise(r => r({ success: true, data: serviceSettings })),
  buyService:
    //p => privateApi(`/listing/v1/services/buy`, method.post, p)
    () => new Promise(r => r({ success: true, data: buyService }))
};
