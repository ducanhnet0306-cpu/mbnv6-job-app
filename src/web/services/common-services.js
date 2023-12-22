import { getCache } from './cache';
import { publicApi } from './api';

const menus = {
  menu_top: [
    {
      id: 101,
      parent_id: 100,
      code: 'manage_listing',
      ga_category: 'menu',
      ga_action: 'manage-lising',
      icon_url: '/icons/manage_listing.svg',
      url: '/dashboard/manage-listing',
      action: 'link',
      auth_type: '',
      is_auth: true,
      is_anonymous: false,
      name: 'Quản lý tin',
      site_id: 3
    },
    {
      id: 102,
      parent_id: 100,
      code: 'notify',
      ga_category: 'menu',
      ga_action: 'notification',
      icon_url: '/icons/notification.svg',
      action: 'popup',
      auth_type: '',
      is_auth: true,
      is_anonymous: true,
      name: 'Thông báo',
      site_id: 3
    },
    {
      id: 103,
      parent_id: 100,
      code: 'sign_in',
      ga_category: 'menu',
      ga_action: 'sign-in',
      icon_url: '/icons/sign_in.svg',
      url: '/account/login',
      action: 'sign-in',
      auth_type: '',
      is_auth: false,
      is_anonymous: true,
      name: 'Đăng nhập',
      site_id: 3
    },
    {
      id: 104,
      parent_id: 100,
      code: 'personal',
      ga_category: 'menu',
      ga_action: 'personal',
      icon_url: '/icons/personal.svg',
      url: '/account',
      action: 'popup',
      auth_type: '',
      is_auth: true,
      is_anonymous: true,
      name: 'Cá nhân',
      site_id: 3
    }
  ],
  menu_bottom: [
    {
      id: 126,
      parent_id: 123,
      code: 'chat',
      ga_category: 'bottom',
      ga_action: 'chat',
      icon_url: '/icons/menus/chat.svg',
      action: 'chat',
      auth_type: '',
      is_auth: true,
      is_anonymous: true,
      name: 'Tin nhắn',
      site_id: 3
    },
    {
      id: 125,
      parent_id: 123,
      code: 'notify',
      ga_category: 'bottom',
      ga_action: 'notify',
      icon_url: '/icons/menus/notification.svg',
      url: '/account/notification',
      action: 'link',
      auth_type: '',
      is_auth: true,
      is_anonymous: true,
      name: 'Thông báo',
      site_id: 3
    },
    {
      id: 127,
      parent_id: 123,
      code: 'employer',
      ga_category: 'bottom',
      ga_action: 'employer',
      icon_url: '/icons/menus/switch.svg',
      url: '/employer',
      action: 'link',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: false,
      name: 'Tìm ứng viên',
      site_id: 3
    },
    {
      id: 128,
      parent_id: 123,
      code: 'jobseeker',
      ga_category: 'bottom',
      ga_action: 'jobseeker',
      icon_url: '/icons/menus/switch.svg',
      url: '/',
      action: 'link',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: true,
      name: 'Tìm việc làm',
      site_id: 3
    }
  ],
  personal_employer: [
    {
      id: 133,
      parent_id: 132,
      code: 'profile',
      ga_category: 'personal',
      ga_action: 'profile',
      icon_url: '/icons/menus/employer-profile.svg',
      url: '/dashboard/profile',
      action: 'link',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: false,
      name: 'Thông tin tài khoản',
      site_id: 3
    },
    {
      id: 134,
      parent_id: 132,
      code: 'change_password',
      ga_category: 'personal',
      ga_action: 'change-password',
      icon_url: '/icons/menus/employer-change-password.svg',
      url: '/dashboard/profile/change-password',
      action: 'link',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: false,
      name: 'Thay đổi mật khẩu',
      site_id: 3
    },
    {
      id: 135,
      parent_id: 132,
      code: 'sign_out',
      ga_category: 'personal',
      ga_action: 'sign-out',
      icon_url: '/icons/menus/employer-log-out.svg',
      url: '',
      action: 'sign-out',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: true,
      name: 'Đăng xuất',
      site_id: 3
    }
  ],
  mbpay_wallet: [
    {
      id: 107,
      parent_id: 121,
      code: 'deposit',
      ga_category: 'personal',
      ga_action: 'deposit',
      icon_url: '/icons/menus/add-money.svg',
      url: '/dashboard/deposit',
      action: 'link',
      auth_type: '',
      is_auth: true,
      is_anonymous: false,
      name: 'Nạp tiền',
      site_id: 3
    },
    {
      id: 110,
      parent_id: 121,
      code: 'coupon',
      ga_category: 'sub_personal',
      ga_action: 'coupon',
      icon_url: '/icons/menus/coupon.svg',
      url: '/dashboard/coupon',
      action: 'link',
      auth_type: '',
      is_auth: true,
      is_anonymous: false,
      name: 'Mã thưởng',
      site_id: 3
    },
    {
      id: 111,
      parent_id: 121,
      code: 'invoice',
      ga_category: 'sub_personal',
      ga_action: 'invoices',
      icon_url: '/icons/menus/invoice.svg',
      url: '/dashboard/invoices',
      action: 'link',
      auth_type: '',
      is_auth: true,
      is_anonymous: false,
      name: 'Quản lý hóa đơn',
      site_id: 3
    },
    {
      id: 112,
      parent_id: 121,
      code: 'transaction',
      ga_category: 'sub_personal',
      ga_action: 'transactions',
      icon_url: '/icons/menus/history-trans.svg',
      url: '/dashboard/transactions',
      action: 'link',
      auth_type: '',
      is_auth: true,
      is_anonymous: false,
      name: 'Lịch sử giao dịch',
      site_id: 3
    }
  ],
  personal_jobseeker: [
    {
      id: 130,
      parent_id: 122,
      code: 'chat',
      ga_category: 'personal',
      ga_action: 'chat',
      icon_url: '/icons/menus/chat.svg',
      action: 'chat',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: true,
      name: 'Tin nhắn',
      site_id: 3
    },
    {
      id: 131,
      parent_id: 122,
      code: 'notify',
      ga_category: 'personal',
      ga_action: 'notification',
      icon_url: '/icons/menus/notification.svg',
      url: '/account/notification',
      action: 'link',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: true,
      name: 'Thông báo',
      site_id: 3
    },
    {
      id: 113,
      parent_id: 122,
      code: 'saved_favorites',
      ga_category: 'sub_personal',
      ga_action: 'saved-favorites',
      icon_url: '/icons/menus/saved-favorite.svg',
      url: '/account/favorite',
      action: 'link',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: true,
      name: 'Tin yêu thích',
      site_id: 3
    },
    {
      id: 114,
      parent_id: 122,
      code: 'saved_searches',
      ga_category: 'sub_personal',
      ga_action: 'saved-searches',
      icon_url: '/icons/menus/saved-search.svg',
      url: '/dashboard/saved-search',
      action: 'link',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: false,
      name: 'Tìm kiếm đã lưu',
      site_id: 3
    },
    {
      id: 115,
      parent_id: 122,
      code: 'profile',
      ga_category: 'personal',
      ga_action: 'profile',
      icon_url: '/icons/menus/profile.svg',
      url: '/dashboard/profile',
      action: 'link',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: false,
      name: 'Thông tin tài khoản',
      site_id: 3
    },
    {
      id: 116,
      parent_id: 122,
      code: 'change_password',
      ga_category: 'personal',
      ga_action: 'change-password',
      icon_url: '/icons/menus/change-password.svg',
      url: '/dashboard/profile/change-password',
      action: 'link',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: false,
      name: 'Thay đổi mật khẩu',
      site_id: 3
    },
    {
      id: 117,
      parent_id: 122,
      code: 'sign_out',
      ga_category: 'personal',
      ga_action: 'sign-out',
      icon_url: '/icons/menus/log-out.svg',
      url: '',
      action: 'sign-out',
      auth_type: 'jobseeker',
      is_auth: true,
      is_anonymous: true,
      name: 'Đăng xuất',
      site_id: 3
    }
  ],
  utilities: [
    {
      id: 109,
      parent_id: 120,
      code: 'candidates',
      ga_category: 'personal',
      ga_action: 'candidates',
      icon_url: '/icons/menus/candidates.svg',
      url: '/candidates',
      action: 'link',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: true,
      name: 'Tìm kiếm ứng viên',
      site_id: 3
    },
    {
      id: 118,
      parent_id: 120,
      code: 'manage_candidates',
      ga_category: 'candidates',
      ga_action: 'manage_candidates',
      icon_url: '/icons/menus/manage_candidates.svg',
      url: '/dashboard/candidates',
      action: 'link',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: false,
      name: 'Quản lý ứng viên',
      site_id: 3
    },
    {
      id: 106,
      parent_id: 120,
      code: 'manage_listing',
      ga_category: 'personal',
      ga_action: 'manage-listing',
      icon_url: '/icons/menus/manage_listing.svg',
      url: '/dashboard/manage-listing',
      action: 'link',
      auth_type: 'employer',
      is_auth: true,
      is_anonymous: false,
      name: 'Quản lý tin tuyển dụng',
      site_id: 3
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
    //return getCache(url, () => publicApi(url));
    return new Promise(r => r({ success: true, data: menus }));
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
