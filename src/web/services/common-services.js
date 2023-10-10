import { getCache } from './cache';
import { publicApi } from './api';

const data = {
  changed_at: [
    {
      id: 100,
      name: 'Hôm nay'
    },
    {
      id: 101,
      name: '1 Tuần trước'
    },
    {
      id: 102,
      name: '1 Tháng trước'
    }
  ],
  education: [
    {
      id: 510,
      name: 'Trung học'
    },
    {
      id: 511,
      name: 'Trung cấp/Nghề'
    },
    {
      id: 512,
      name: 'Cao đẳng'
    },
    {
      id: 513,
      name: 'Đại học'
    },
    {
      id: 514,
      name: 'Sau đại học'
    },
    {
      id: 515,
      name: 'Khác'
    }
  ],
  is_ready: [
    {
      id: 300,
      name: 'Sẵn sàng đi làm ngay'
    },
    {
      id: 301,
      name: 'Tất cả'
    }
  ],
  job_contract_type: [
    {
      id: 500,
      name: 'Toàn thời gian'
    },
    {
      id: 501,
      name: 'Bán thời gian'
    },
    {
      id: 502,
      name: 'Theo hợp đồng/Tư vấn'
    },
    {
      id: 503,
      name: 'Theo sản phẩm/Làm tại nhà'
    },
    {
      id: 504,
      name: 'Làm theo ca'
    },
    {
      id: 505,
      name: 'Thực tập'
    },
    {
      id: 506,
      name: 'Khác'
    }
  ],
  is_satisfied: [
    {
      id: 400,
      name: 'Hồ sơ tốt'
    },
    {
      id: 401,
      name: 'Tất cả'
    }
  ],
  experience: [
    {
      id: 601,
      name: '< 1 năm'
    },
    {
      id: 602,
      name: '1-2 năm'
    },
    {
      id: 603,
      name: '2-3 năm'
    },
    {
      id: 604,
      name: '3-5 năm'
    },
    {
      id: 605,
      name: '5-10 năm'
    },
    {
      id: 606,
      name: '> 10 năm'
    }
  ],
  gender: [
    {
      id: 200,
      name: 'Tất cả'
    },
    {
      id: 201,
      name: 'Nam'
    },
    {
      id: 202,
      name: 'Nữ'
    }
  ],
  job_types: [
    {
      id: 4,
      name: 'Quản lý'
    },
    {
      id: 5,
      name: 'Kế toán'
    },
    {
      id: 7,
      name: 'Y dược'
    },
    {
      id: 8,
      name: 'Hành chính nhân sự'
    },
    {
      id: 9,
      name: 'Công nghệ thông tin'
    },
    {
      id: 10,
      name: 'Thợ in'
    },
    {
      id: 11,
      name: 'Kinh doanh'
    },
    {
      id: 12,
      name: 'Nhân viên tư vấn'
    },
    {
      id: 13,
      name: 'Giáo viên'
    },
    {
      id: 14,
      name: 'Bán hàng'
    },
    {
      id: 15,
      name: 'An ninh, bảo vệ'
    },
    {
      id: 16,
      name: 'May mặc, giầy da'
    },
    {
      id: 17,
      name: 'Giao chở hàng'
    },
    {
      id: 18,
      name: 'Bếp'
    },
    {
      id: 19,
      name: 'Nhân viên khách sạn'
    },
    {
      id: 185,
      name: 'Nhân viên massage'
    },
    {
      id: 184,
      name: 'Thợ cắt tóc gội đầu'
    },
    {
      id: 183,
      name: 'Lái xe, phụ xe'
    },
    {
      id: 182,
      name: 'Người giúp việc, tạp vụ'
    },
    {
      id: 181,
      name: 'Thợ điện'
    },
    {
      id: 2581,
      name: 'Việc bán thời gian'
    },
    {
      id: 2583,
      name: 'Nhân viên marketing'
    },
    {
      id: 3037,
      name: 'Công nhân'
    },
    {
      id: 3066,
      name: 'Thu ngân'
    },
    {
      id: 3067,
      name: 'Thợ làm nails'
    },
    {
      id: 3068,
      name: 'Thợ mộc'
    },
    {
      id: 3069,
      name: 'Nhân viên thẩm mỹ'
    },
    {
      id: 3070,
      name: 'Pha chế'
    },
    {
      id: 3071,
      name: 'Telesale'
    },
    {
      id: 3072,
      name: 'Lễ tân'
    },
    {
      id: 3073,
      name: 'Thợ sửa xe'
    },
    {
      id: 3074,
      name: 'PG'
    },
    {
      id: 3075,
      name: 'Thư ký'
    },
    {
      id: 3076,
      name: 'Nhân viên kho'
    },
    {
      id: 3077,
      name: 'IT Phần mềm'
    },
    {
      id: 3078,
      name: 'Logistics'
    },
    {
      id: 3079,
      name: 'QA/QC'
    },
    {
      id: 3080,
      name: 'Thiết kế'
    },
    {
      id: 3081,
      name: 'Xuất nhập khẩu'
    },
    {
      id: 179,
      name: 'Các Ngành nghề khác'
    }
  ]
};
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
    return getCache(url, () => publicApi(url));
  },
  getCandidateFilter: () => {
    const url = '/job/v1/common/candidate-filter';
    return new Promise(resolve => resolve({ success: true, data: data }));
    // return getCache(url, () => publicApi(url));
  }
};
