import { getCache } from './cache';
import { publicApi } from './api';

// const jobConfig = {
//   job_contract_type: [
//     {
//       id: 500,
//       name: 'Toàn thời gian'
//     },
//     {
//       id: 501,
//       name: 'Bán thời gian'
//     },
//     {
//       id: 502,
//       name: 'Theo hợp đồng/Tư vấn'
//     },
//     {
//       id: 503,
//       name: 'Theo sản phẩm/Làm tại nhà'
//     },
//     {
//       id: 504,
//       name: 'Làm theo ca'
//     },
//     {
//       id: 505,
//       name: 'Thực tập'
//     },
//     {
//       id: 506,
//       name: 'Khác'
//     }
//   ],
//   education: [
//     {
//       id: 510,
//       name: 'Trung học'
//     },
//     {
//       id: 511,
//       name: 'Trung cấp/Nghề'
//     },
//     {
//       id: 512,
//       name: 'Cao đẳng'
//     },
//     {
//       id: 513,
//       name: 'Đại học'
//     },
//     {
//       id: 514,
//       name: 'Sau đại học'
//     },
//     {
//       id: 515,
//       name: 'Khác'
//     }
//   ],
//   gender: [
//     {
//       id: 524,
//       name: 'Nam'
//     },
//     {
//       id: 525,
//       name: 'Nữ'
//     },
//     {
//       id: 523,
//       name: 'Không muốn tiết lộ'
//     }
//   ],
//   experience: [
//     {
//       id: 601,
//       name: '< 1 năm'
//     },
//     {
//       id: 602,
//       name: '1-2 năm'
//     },
//     {
//       id: 603,
//       name: '2-3 năm'
//     },
//     {
//       id: 604,
//       name: '3-5 năm'
//     },
//     {
//       id: 605,
//       name: '5-10 năm'
//     },
//     {
//       id: 606,
//       name: '> 10 năm'
//     }
//   ],
//   job_salary_type: [
//     {
//       id: 611,
//       name: 'Theo tháng'
//     },
//     {
//       id: 612,
//       name: 'Theo ngày'
//     },
//     {
//       id: 613,
//       name: 'Theo giờ'
//     },
//     {
//       id: 614,
//       name: 'Lương khoán'
//     }
//   ],
//   status_id: [
//     {
//       id: 1,
//       name: 'Mới'
//     },
//     {
//       id: 2,
//       name: 'Chờ liên hệ'
//     },
//     {
//       id: 3,
//       name: 'Đã liên hệ'
//     },
//     {
//       id: 4,
//       name: 'Không phù hợp'
//     }
//   ],
//   jobseeker_gender: [
//     {
//       id: 800,
//       name: 'Nam'
//     },
//     {
//       id: 801,
//       name: 'Nữ'
//     },
//     {
//       id: 802,
//       name: 'Khác'
//     }
//   ],
//   jobseeker_position: [
//     {
//       id: 900,
//       name: 'Quản lý'
//     },
//     {
//       id: 901,
//       name: 'Nhân viên'
//     },
//     {
//       id: 902,
//       name: 'Nhân viên thực tập/thử việc'
//     }
//   ],
//   job_types: [
//     {
//       id: 11,
//       name: 'Kinh doanh'
//     },
//     {
//       id: 14,
//       name: 'Bán hàng'
//     },
//     {
//       id: 182,
//       name: 'Người giúp việc, tạp vụ'
//     },
//     {
//       id: 3037,
//       name: 'Công nhân'
//     },
//     {
//       id: 183,
//       name: 'Lái xe, phụ xe'
//     },
//     {
//       id: 5,
//       name: 'Kế toán, thu ngân'
//     },
//     {
//       id: 15,
//       name: 'An ninh, bảo vệ'
//     },
//     {
//       id: 16,
//       name: 'May mặc, giầy da'
//     },
//     {
//       id: 12,
//       name: 'Tư vấn, Chăm sóc khách hàng'
//     },
//     {
//       id: 17,
//       name: 'Giao chở hàng'
//     },
//     {
//       id: 2581,
//       name: 'Việc làm bán thời gian'
//     },
//     {
//       id: 8,
//       name: 'NV Văn phòng, hành chính, nhân sự'
//     },
//     {
//       id: 184,
//       name: 'Cắt tóc, gội đầu, làm móng'
//     },
//     {
//       id: 19,
//       name: 'Nhân viên Nhà hàng, khách sạn, quán'
//     },
//     {
//       id: 181,
//       name: 'Thợ mộc, điện, xây dựng, cơ khí'
//     },
//     {
//       id: 185,
//       name: 'Massage, Thẩm mỹ'
//     },
//     {
//       id: 7,
//       name: 'Y dược'
//     },
//     {
//       id: 18,
//       name: 'Bếp, pha chế'
//     },
//     {
//       id: 2583,
//       name: 'Marketing, PR, quảng cáo'
//     },
//     {
//       id: 13,
//       name: 'Giáo viên, gia sư'
//     },
//     {
//       id: 10,
//       name: 'Kỹ sư Xây dựng, Cơ khí, Mỹ thuật, In'
//     },
//     {
//       id: 9,
//       name: 'Kỹ sư điện, điện tử, Công nghệ thông tin'
//     },
//     {
//       id: 4,
//       name: 'Giám đốc, Quản lý, Trưởng phòng'
//     },
//     {
//       id: 180,
//       name: 'Lao động phổ thông khác'
//     },
//     {
//       id: 179,
//       name: 'Tuyển Ngành nghề khác'
//     }
//   ]
// };

export const commonServices = {
  getFooter: () => {
    const url = '/job/v1/common/footer';
    return getCache(url, () => publicApi(url));
  },
  getMenuConfig: () => {
    const url = '/job/v1/common/menu-config';
    return getCache(url, () => publicApi(url));
  },
  getJobConfig: () => {
    const url = '/job/v1/common/config';
    // return new Promise(resolve => resolve({ success: true, data: jobConfig }));
    return getCache(url, () => publicApi(url));
  }
};
