import { getCache } from './cache';
import { publicApi } from './api';

const dataFooter = {
  support: [
    {
      id: 21,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Về chúng tôi',
      url: 'https://vieclam.net/blog/about/',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 1,
      updated: '2024-02-16T15:49:32.336319+07:00'
    },
    {
      id: 22,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Điều khoản sử dụng',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 2,
      updated: '2024-02-16T15:50:35.100606+07:00'
    },
    {
      id: 23,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Hỗ trợ đăng tin',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 3,
      updated: '2024-02-16T15:51:18.62405+07:00'
    },
    {
      id: 24,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Báo giá quảng cáo',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 4,
      updated: '2024-02-16T15:52:53.41485+07:00'
    },
    {
      id: 25,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Mua hàng an toàn',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 5,
      updated: '2024-02-16T15:53:07.927393+07:00'
    },
    {
      id: 26,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Chính sách quyền riêng tư',
      url: '/',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 6,
      updated: '2024-02-16T15:54:03.091801+07:00'
    },
    {
      id: 27,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Quy chế hoạt động',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 7,
      updated: '2024-02-16T15:54:35.583087+07:00'
    },
    {
      id: 28,
      parent_id: 0,
      link_type_id: 3,
      code: 'support',
      name: 'Sitemaps',
      url: 'https://vieclam.net/blog/sitemap/',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 8,
      updated: '2024-02-16T15:55:27.699054+07:00'
    }
  ],
  candidate: [
    {
      id: 29,
      parent_id: 0,
      link_type_id: 3,
      code: 'candidate',
      name: 'Tạo hồ sơ',
      url: 'https://vieclam.net/create-jobseeker',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 1,
      updated: '2024-02-16T15:59:49.993594+07:00'
    },
    {
      id: 30,
      parent_id: 0,
      link_type_id: 3,
      code: 'candidate',
      name: 'Tìm việc làm',
      url: 'https://vieclam.net/tim-viec-lam',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 2,
      updated: '2024-02-16T16:00:10.075628+07:00'
    },
    {
      id: 31,
      parent_id: 0,
      link_type_id: 3,
      code: 'candidate',
      name: 'Cẩm nang nghề nghiệp',
      url: 'https://vieclam.net/blog/',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 3,
      updated: '2024-02-16T16:00:29.194535+07:00'
    },
    {
      id: 32,
      parent_id: 0,
      link_type_id: 3,
      code: 'candidate',
      name: 'Mẹo tìm việc',
      url: 'https://vieclam.net/blog/meo-tim-viec/',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 4,
      updated: '2024-02-16T16:00:50.454177+07:00'
    }
  ],
  employer: [
    {
      id: 33,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Đăng tin tuyển dụng',
      url: 'https://muaban.net/dang-tin',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 1,
      updated: '2024-02-16T16:02:04.180269+07:00'
    },
    {
      id: 34,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Tìm kiếm ứng viên',
      url: 'https://vieclam.net/candidates',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 2,
      updated: '2024-02-16T16:02:32.378391+07:00'
    },
    {
      id: 35,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Quản lý ứng viên',
      url: 'https://vieclam.net/dashboard/candidates',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 3,
      updated: '2024-02-16T16:02:49.059072+07:00'
    },
    {
      id: 36,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Quản lý tin tuyển dụng',
      url: 'https://vieclam.net/dashboard/manage-listing',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 4,
      updated: '2024-02-16T16:03:07.305995+07:00'
    },
    {
      id: 37,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Mẹo tuyển dụng',
      url: 'https://vieclam.net/blog/meo-tuyen-dung/',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 5,
      updated: '2024-02-16T16:03:35.429475+07:00'
    },
    {
      id: 38,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Tin tức & khuyến mãi',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 6,
      updated: '2024-02-16T16:03:59.234798+07:00'
    },
    {
      id: 39,
      parent_id: 0,
      link_type_id: 3,
      code: 'employer',
      name: 'Hướng dẫn thanh toán',
      url: '#',
      ga_category: '',
      ga_action: '',
      publish: true,
      no_follow: true,
      target_blank: true,
      sort: 7,
      updated: '2024-02-16T16:04:07.332844+07:00'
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
