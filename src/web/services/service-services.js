import { method, privateApi } from './api';

export const serviceServices = {
  getServiceSetting: p =>
    privateApi(
      `/listing/v1/jobservices/settings/${p.id}?category_id=${p.category_id}&subcategory_id=${p.subcategory_id}`,
      method.get
    ),
  getServiceSetting: p => {
    return new Promise(resolve =>
      resolve({
        success: true,
        data: {
          premiums: [
            {
              service_id: 9032,
              display_amount: '2.696.500',
              unit_amount: 2696500.0,
              amount: '1.299.000đ',
              amount_value: 1299000.0,
              discount: 52,
              discount_amount: 1397500.0,
              has_free: false,
              service_type: 'combo',
              name: 'Nổi bật',
              description:
                'Tin xuất hiện ở <b>trang chủ, ghim</b> đầu danh sách, hiển thị <b>to nổi bật với nền xanh</b>, đẩy giờ vàng <b>14 lần</b>'
            },
            {
              service_id: 9016,
              display_amount: '1.302.500',
              unit_amount: 1302500.0,
              amount: '669.000đ',
              amount_value: 669000.0,
              discount: 49,
              discount_amount: 633500.0,
              has_free: false,
              service_type: 'combo',
              name: 'Cao cấp',
              description:
                'Tin xuất hiện ở <b>trang chủ</b>, hiển thị <b>to nổi bật với nền xanh</b>, đẩy giờ vàng <b>7 lần</b>'
            }
          ],
          standards: [
            {
              service_id: 9008,
              display_amount: '560.500',
              unit_amount: 560500.0,
              amount: '349.000đ',
              amount_value: 349000.0,
              discount: 38,
              discount_amount: 211500.0,
              has_free: false,
              service_type: 'combo',
              name: 'Chuyên nghiệp',
              description:
                'Tin <b>nền xanh</b>, đẩy giờ vàng <b>2 lần</b>, đẩy giờ thường <b>7 lần</b>'
            },
            {
              service_id: 9004,
              display_amount: '234.500',
              unit_amount: 234500.0,
              amount: '149.000đ',
              amount_value: 149000.0,
              discount: 36,
              discount_amount: 85500.0,
              has_free: false,
              service_type: 'combo',
              name: 'Tiêu chuẩn',
              description:
                'Tin <b>nền vàng</b> (sau nền xanh), đẩy giờ thường <b>7 lần</b>'
            },
            {
              service_id: 9002,
              display_amount: '85.000',
              unit_amount: 85000.0,
              amount: '69.000đ',
              amount_value: 69000.0,
              discount: 19,
              discount_amount: 16000.0,
              has_free: false,
              service_type: 'combo',
              name: 'Tiết kiệm',
              description:
                'Tin <b>nền vàng</b> (sau nền xanh), đẩy giờ thường <b>2 lần</b>'
            },
            {
              service_id: 9001,
              display_amount: '',
              unit_amount: 0.0,
              amount: '0đ',
              amount_value: 0.0,
              discount: 0,
              discount_amount: 0.0,
              has_free: true,
              service_type: 'free',
              name: 'Miễn phí',
              description:
                'Tin <b>nền trắng</b> (sau nền vàng), hiển thị 10 ngày, làm mới lượt miễn phí sau mỗi 15 ngày'
            }
          ],
          addons: [
            {
              service_id: 10016,
              display_amount: '999.000',
              unit_amount: 999000.0,
              amount: '999.000đ / 7ngày',
              amount_value: 999000.0,
              discount: 0,
              discount_amount: 0.0,
              has_free: false,
              service_type: 'addon',
              name: 'Ghim đầu trang',
              description: 'Ghim tin đăng trên vị trí đầu trang.'
            },
            {
              service_id: 10008,
              display_amount: '299.000',
              unit_amount: 299000.0,
              amount: '299.000đ / 7ngày',
              amount_value: 299000.0,
              discount: 0,
              discount_amount: 0.0,
              has_free: false,
              service_type: 'addon',
              name: 'Hiển thị "đãi ngộ" hấp dẫn',
              description: 'Hiển thị 3 lý do ứng viên nên ứng tuyển.'
            },
            {
              service_id: 10004,
              display_amount: '199.000',
              unit_amount: 199000.0,
              amount: '199.000đ / 7ngày',
              amount_value: 199000.0,
              discount: 0,
              discount_amount: 0.0,
              has_free: false,
              service_type: 'addon',
              name: 'Tiêu đề nổi bật',
              description: 'Đổi màu tiêu đề tin sang MÀU ĐỎ nổi bật.'
            },
            {
              service_id: 10002,
              display_amount: '199.000',
              unit_amount: 199000.0,
              amount: '199.000đ / 7ngày',
              amount_value: 199000.0,
              discount: 0,
              discount_amount: 0.0,
              has_free: false,
              service_type: 'addon',
              name: 'Nhãn HOT',
              description: 'Hiển thị nhãn HOT ngay trên tin đăng.'
            },
            {
              service_id: 10001,
              display_amount: '199.000',
              unit_amount: 199000.0,
              amount: '199.000đ / 7ngày',
              amount_value: 199000.0,
              discount: 0,
              discount_amount: 0.0,
              has_free: false,
              service_type: 'addon',
              name: 'Nhãn Gấp',
              description: 'Hiển thị nhãn GẤP ngay trên tin đăng.'
            }
          ],
          displays: []
        }
      })
    );
  },
  buyService: p => privateApi(`/listing/v1/jobservices/buy`, method.post, p)
};
