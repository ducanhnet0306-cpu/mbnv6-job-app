import { Resources } from '@/resources';
import {
  JobseekerInfo,
  MenuGroup,
  PersonalButtons,
  PersonalInfoDefaultWapper
} from './style';
import { useEffect, useState } from 'react';
import { jobseekerServices } from '@/services';

// Mock data, khi api xong cần gọi api
const ultilities = [
  {
    id: 51,
    parent_id: 30,
    code: 'candidates',
    ga_category: 'candidates',
    ga_action: 'candidates',
    icon_url: '/icons/personal/candidates.svg',
    url: '/dashboard/candidates',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Hồ sơ ứng viên'
  },
  {
    id: 31,
    parent_id: 30,
    code: 'manage_listing',
    ga_category: 'personal',
    ga_action: 'manage-listing',
    icon_url: '/icons/personal/manage.svg',
    url: '/dashboard/manage-listing',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Quản lý tin tuyển dụng'
  },
  {
    id: 34,
    parent_id: 30,
    code: 'agent',
    ga_category: 'personal',
    ga_action: 'agent',
    icon_url: '/icons/personal/agent-profile.svg',
    url: '/dashboard/agent',
    action: 'link',
    auth_type: 'agent',
    is_auth: true,
    is_anonymous: false,
    name: 'Thông tin đại lý'
  },
  {
    id: 46,
    parent_id: 30,
    code: 'saved_favorites',
    ga_category: 'sub_personal',
    ga_action: 'saved-favorites',
    icon_url: '/icons/personal/saved-favorite.svg',
    url: '/account/favorite',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: true,
    name: 'Tin yêu thích'
  },
  {
    id: 47,
    parent_id: 30,
    code: 'saved_searches',
    ga_category: 'sub_personal',
    ga_action: 'saved-searches',
    icon_url: '/icons/personal/saved-search.svg',
    url: '/dashboard/saved-search',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Tìm kiếm đã lưu'
  }
];

const mbpayWallets = [
  {
    id: 32,
    parent_id: 30,
    code: 'deposit',
    ga_category: 'personal',
    ga_action: 'deposit',
    icon_url: '/icons/personal/add-money.svg',
    url: '/dashboard/deposit',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Nạp tiền'
  },

  {
    id: 43,
    parent_id: 30,
    code: 'coupon',
    ga_category: 'sub_personal',
    ga_action: 'coupon',
    icon_url: '/icons/personal/coupon.svg',
    url: '/dashboard/coupon',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Mã thưởng'
  },
  {
    id: 44,
    parent_id: 30,
    code: 'invoice',
    ga_category: 'sub_personal',
    ga_action: 'invoices',
    icon_url: '/icons/personal/invoice.svg',
    url: '/dashboard/invoices',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Quản lý hóa đơn'
  },
  {
    id: 45,
    parent_id: 30,
    code: 'transaction',
    ga_category: 'sub_personal',
    ga_action: 'transactions',
    icon_url: '/icons/personal/history-trans.svg',
    url: '/dashboard/transactions',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Lịch sử giao dịch'
  }
];

const personals = [
  {
    id: 48,
    parent_id: 30,
    code: 'profile',
    ga_category: 'personal',
    ga_action: 'profile',
    icon_url: '/icons/personal/profile.svg',
    url: '/dashboard/profile',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Thông tin tài khoản'
  },
  {
    id: 49,
    parent_id: 30,
    code: 'change_password',
    ga_category: 'personal',
    ga_action: 'change-password',
    icon_url: '/icons/personal/change-password.svg',
    url: '/dashboard/profile/change-password',
    action: 'link',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Thay đổi mật khẩu'
  },
  {
    id: 50,
    parent_id: 30,
    code: 'sign_out',
    ga_category: 'personal',
    ga_action: 'sign-out',
    icon_url: '/icons/personal/log-out.svg',
    action: 'sign-out',
    auth_type: '',
    is_auth: true,
    is_anonymous: false,
    name: 'Đăng xuất'
  }
];

const PersonalMenu = ({ authorized, self, jobseeker }) => {
  return (
    <div>
      {authorized ? (
        <JobseekerInfo self={self} jobseeker={jobseeker} />
      ) : (
        <>
          <PersonalInfoDefaultWapper>
            <img
              width={80}
              height={80}
              alt="avatar"
              src={Resources.images.defaultAvatar}
            />
            <PersonalButtons />
          </PersonalInfoDefaultWapper>
        </>
      )}

      <MenuGroup
        items={ultilities}
        self={self}
        title="Tiện ích"
        authorized={authorized}
      />
      <MenuGroup
        items={mbpayWallets}
        self={self}
        title="Ví MBPay+"
        authorized={authorized}
      />
      <MenuGroup
        items={personals}
        self={self}
        title="Cá nhân"
        authorized={authorized}
      />
    </div>
  );
};

export default PersonalMenu;
