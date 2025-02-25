export const MenusUtilitiesEmployer = [
  {
    id: 106,
    parent_id: 120,
    code: 'manage_listing',
    ga_category: 'personal',
    ga_action: 'manage-listing',
    icon_url: '/icons/menus/manage_listing.svg',
    url: '/dashboard/manage-listing',
    action: 'link',
    auth_type: '',
    is_auth: false,
    is_anonymous: false,
    name: 'Quản lý tin tuyển dụng',
    site_id: 3,
    group_id: 0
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
    auth_type: '',
    is_auth: false,
    is_anonymous: false,
    name: 'Quản lý ứng viên',
    site_id: 3,
    group_id: 0
  },
  {
    id: 109,
    parent_id: 120,
    code: 'candidates',
    ga_category: 'personal',
    ga_action: 'candidates',
    icon_url: '/icons/menus/candidates.svg',
    url: '/dashboard/ung-vien',
    action: 'link',
    auth_type: '',
    is_auth: false,
    is_anonymous: true,
    name: 'Tìm kiếm ứng viên',
    site_id: 3,
    group_id: 0
  }
];

export const FILTER_DATA = {
  url: '/dashboard/ung-vien',
  sub_url: '',
  query: '',
  key: 'f57ebd8b8e2a7fb854cccd0e68a8de85',
  key_query: 'f57ebd8b8e2a7fb854cccd0e68a8de85',
  key_breadcrumb: '5613e70170de49cd3d52be47ad9b91bf',
  // filters: {},
  breadcrumbs: [
    {
      url: '/',
      name: 'Trang chủ'
    },
    {
      url: '/dashboard/unng-vien',
      name: 'Ứng viên'
    }
  ],
  link: []
};
