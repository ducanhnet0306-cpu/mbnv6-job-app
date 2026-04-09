import { Resources } from '@/resources';

export const MenuBottomJobseekerData = [
  {
    id: 1,
    name: 'Trang chủ',
    url: '/',
    icon_pos: { x: 98, y: 14 },
    icon_active_pos: { x: 185, y: 14 },
    code: 'home',
    is_auth: false
  },
  {
    id: 2,
    name: 'Thông báo',
    url: Resources.pages.notify,
    icon_pos: { x: 98, y: 66 },
    icon_active_pos: { x: 185, y: 66 },
    code: 'notify',
    is_auth: false
  },
  {
    id: 3,
    name: 'Ứng tuyển',
    url: Resources.pages.listing,
    icon_pos: { x: 82, y: 270 },
    icon_active_pos: { x: 82, y: 270 },
    code: 'apply',
    is_special: true,
    is_auth: false
  },
  {
    id: 4,
    name: 'Tin nhắn',
    url: '',
    icon_pos: { x: 98, y: 118 },
    icon_active_pos: { x: 185, y: 118 },
    code: 'chat',
    is_auth: true
  },
  {
    id: 5,
    name: 'Hồ sơ/CV',
    url: Resources.pages.jobseeker,
    icon_pos: { x: 98, y: 170 },
    icon_active_pos: { x: 185, y: 170 },
    code: 'CV',
    is_auth: true
  }
];

export const MenuBottomEmployerData = [
  {
    id: 6,
    name: 'Trang chủ',
    url: '/',
    icon_pos: { x: 98, y: 14 },
    icon_active_pos: { x: 185, y: 14 },
    code: 'home',
    is_auth: false
  },
  {
    id: 7,
    name: 'Thông báo',
    url: Resources.pages.notify,
    icon_pos: { x: 98, y: 66 },
    icon_active_pos: { x: 185, y: 66 },
    code: 'notify',
    is_auth: false
  },
  {
    id: 8,
    name: 'Đăng tuyển',
    url: Resources.pages.postingFlow,
    icon_pos: { x: 82, y: 350 },
    icon_active_pos: { x: 82, y: 350 },
    code: 'posting',
    is_special: true,
    is_auth: true
  },
  {
    id: 9,
    name: 'Tin nhắn',
    url: '',
    icon_pos: { x: 98, y: 118 },
    icon_active_pos: { x: 185, y: 118 },
    code: 'chat',
    is_auth: true
  },
  {
    id: 10,
    name: 'Quản lý tin',
    url: Resources.pages.manageListing,
    icon_pos: { x: 98, y: 222 },
    icon_active_pos: { x: 185, y: 222 },
    code: 'manage_listing',
    is_auth: true
  }
];
