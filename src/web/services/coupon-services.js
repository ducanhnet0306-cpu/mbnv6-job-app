import { method, publicApi } from './api';

const coupons = [
  {
    amount: 20000.0,
    amount_display: '20.000 đ',
    code: 'Free',
    expired_at: '0001-01-01T00:00:00+07:06',
    expired_display: '01/01/0001',
    id: 0,
    is_percent: false,
    limit_max_amount: 0,
    is_disabled: true,
    is_free: true,
    badge_free: 'Tin thường 10 ngày',
    category_ids: [2, 35, 33, 34, 39],
    descriptions: ['Áp dụng cho tin đăng mới', 'Mỗi chuyên mục áp dụng 1 lần']
  },
  {
    amount: 10,
    amount_display: '10%',
    code: 'MB10',
    description: '',
    expired_at: '2024-08-18T23:59:59.999+07:00',
    expired_display: '18/08/2024',
    id: 325,
    is_percent: true,
    limit_max_amount: 999999999,
    is_disabled: false,
    is_free: false
  },
  {
    amount: 28.0,
    amount_display: '28%',
    code: 'MB29',
    description: '',
    expired_at: '2024-08-18T23:59:59.999+07:00',
    expired_display: '18/08/2024',
    id: 327,
    is_percent: true,
    limit_max_amount: 999999999,
    is_disabled: true,
    is_free: false
  },
  {
    amount: 20000,
    amount_display: '20.000đ',
    code: '20.000',
    description: '',
    expired_at: '2024-08-18T23:59:59.999+07:00',
    expired_display: '18/08/2024',
    id: 326,
    is_percent: false,
    limit_max_amount: 999999999,
    is_disabled: false,
    is_free: false
  }
];
export const couponServices = {
  getMyCoupons: p => {
    const url = '/wallet/v1/coupons/my-coupons';
    // return publicApi(url, method.post, p);
    return new Promise(r => r({ success: true, data: coupons }));
  }
};
