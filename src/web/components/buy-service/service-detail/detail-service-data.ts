export interface DetailService {
  display_time?: string;
  addon_time?: string;
  images?: string[];
  benefit?: string[];
}

export const detailServiceData: Record<number, DetailService> = {
  9032: {
    display_time: 'Thời gian hiển thị tin đăng: 30 ngày',
    addon_time: 'Thời gian hiệu lực của dịch vụ: 1 tuần',
    benefit: [
      '14 lần đẩy tin khung giờ vàng (3 khung giờ có lượt truy cập cao nhất) trong 7 ngày',
      '21 lần đẩy tin khung giờ thường (các khung giờ còn lại)  trong 7 ngày',
      '30 lần mở khóa xem hồ sơ '
    ],
    images: [
      '/images/buy-service/topads/topads-1.png',
      '/images/buy-service/topads/topads-2.png',
      '/images/buy-service/topads/topads-3.png',
      '/images/buy-service/topads/topads-4.png'
    ]
  },
  9016: {
    display_time: 'Thời gian hiển thị tin đăng: 30 ngày',
    addon_time: 'Thời gian hiệu lực của dịch vụ: 1 tuần',
    benefit: [
      '7 lần đẩy tin khung giờ vàng (3 khung giờ có lượt truy cập cao nhất) trong 7 ngày',
      '14 lần đẩy tin khung giờ thường (các khung giờ còn lại)  trong 7 ngày',
      '10 lần mở khóa xem hồ sơ '
    ],
    images: [
      '/images/buy-service/advance/advance-1.png',
      '/images/buy-service/advance/advance-2.png',
      '/images/buy-service/advance/advance-3.png',
      '/images/buy-service/advance/advance-4.png'
    ]
  },
  9008: {
    display_time: 'Thời gian hiển thị tin đăng: 30 ngày',
    addon_time: 'Thời gian hiệu lực của dịch vụ: 1 tuần',
    benefit: [
      '2 lần đẩy tin khung giờ vàng (3 khung giờ có lượt truy cập cao nhất) trong 7 ngày',
      '5 lần đẩy tin khung giờ thường (các khung giờ còn lại)  trong 7 ngày',
      '7 lần mở khóa xem hồ sơ '
    ],
    images: [
      '/images/buy-service/pro/pro-1.png',
      '/images/buy-service/pro/pro-2.png',
      '/images/buy-service/pro/pro-3.png'
    ]
  },
  9004: {
    display_time: 'Thời gian hiển thị tin đăng: 30 ngày',
    addon_time: 'Thời gian hiệu lực của dịch vụ: 1 tuần',
    benefit: [
      '7 lần đẩy tin khung giờ thường (các khung giờ còn lại)  trong 7 ngày'
    ],
    images: [
      '/images/buy-service/standard/standard-1.png',
      '/images/buy-service/standard/standard-2.png',
      '/images/buy-service/standard/standard-3.png'
    ]
  },
  9002: {
    display_time: 'Thời gian hiển thị tin đăng: 30 ngày',
    addon_time: 'Thời gian hiệu lực của dịch vụ: 1 tuần',
    benefit: [
      '2 lần đẩy tin khung giờ thường (các khung giờ còn lại)  trong 7 ngày'
    ],
    images: [
      '/images/buy-service/save/save-1.png',
      '/images/buy-service/save/save-2.png',
      '/images/buy-service/save/save-3.png'
    ]
  },
  9001: {
    display_time: 'Thời gian hiển thị tin đăng: 10 ngày',
    addon_time: '',
    benefit: [],
    images: [
      '/images/buy-service/free/free-1.png',
      '/images/buy-service/free/free-2.png',
      '/images/buy-service/free/free-3.png'
    ]
  }
};
