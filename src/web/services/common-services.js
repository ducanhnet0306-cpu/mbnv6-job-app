import { getCache } from './cache';
import { publicApi } from './api';

const dataFooter = {
  support: [
    {
      id: 1,
      link_type_id: 1,
      name: 'Điều khoản sử dụng',
      code: 'about_us1',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 2,
      link_type_id: 1,
      name: 'Hỗ trợ đăng tin',
      code: 'about_us2',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 3,
      link_type_id: 1,
      name: 'Báo giá quảng cáo',
      code: 'about_us3',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 4,
      link_type_id: 1,
      name: 'Mua hàng an toàn',
      code: 'about_us4',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 5,
      link_type_id: 1,
      name: 'Sitemap',
      code: 'about_us5',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    }
  ],
  candidate: [
    {
      id: 1,
      link_type_id: 1,
      name: 'Tạo hồ sơ',
      code: 'about_us1',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 2,
      link_type_id: 1,
      name: 'Tìm việc làm',
      code: 'about_us2',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 3,
      link_type_id: 1,
      name: 'Cẩm nang nghề nghiệp',
      code: 'about_us3',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 4,
      link_type_id: 1,
      name: 'Mẹo tìm việc',
      code: 'about_us4',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    }
  ],
  employer: [
    {
      id: 1,
      link_type_id: 1,
      name: 'Đăng tin tuyển dụng',
      code: 'about_us1',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 2,
      link_type_id: 1,
      name: 'Tìm kiếm ứng viên',
      code: 'about_us2',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 3,
      link_type_id: 1,
      name: 'Quản lý ứng viên',
      code: 'about_us3',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 4,
      link_type_id: 1,
      name: 'Quảng lý tin tuyển dụng',
      code: 'about_us4',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },

    {
      id: 5,
      link_type_id: 1,
      name: 'Mẹo tuyển dụng',
      code: 'about_us4',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 6,
      link_type_id: 1,
      name: 'Tin tức & khuyến mãi',
      code: 'about_us4',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    },
    {
      id: 7,
      link_type_id: 1,
      name: 'Hướng dẫn thanh toán',
      code: 'about_us4',
      no_follow: true,
      parent_id: 0,
      publish: true,
      sort: 1,
      target_blank: true,
      updated: '2023-08-23T11:10:35.166933+07:00',
      url: '#'
    }
  ]
};

export const commonServices = {
  getFooter: () => {
    const url = '/job/v1/common/footer';
    // return getCache(url, () => publicApi(url));
    return new Promise(resolve => resolve({ success: true, data: dataFooter }));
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
    return getCache(url, () => publicApi(url));
  }
};
