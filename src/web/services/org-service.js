import queryString from 'query-string';
import { method, privateApi } from './api';
import { getCache } from './cache';

const data = {
  items: [
    {
      id: 1,
      name: 'CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ DỊCH VỤ CẢNG HÀNG KHÔNG VIỆT NAM CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ DỊCH VỤ CẢNG HÀNG KHÔNG VIỆT NAM',
      tax_code: '1234567890',
      site_url: '',
      industry_ids: [],
      org_size: 1,
      org_type: 1,
      org_level: 2,
      about: 'About Org 1',
      address: 'Address Org 1',
      jobs: 12,
      logo: '/icons/default-logo-org.svg',
      industry_names: ['CNTT', 'Xây dựng'],
      org_size_name: '1-10 nhân sự',
      is_partner: true
    },
    {
      id: 2,
      name: 'Org 2',
      tax_code: '1234567890',
      site_url: '',
      industry_ids: [1, 2, 3],
      org_size: 1,
      org_type: 1,
      org_level: 2,
      about: 'About Org 2',
      address: 'Address Org 2',
      jobs: 12,
      logo: '/icons/default-logo-org.svg',
      industry_names: ['Y tế', 'Dược'],
      org_size_name: '20-50 nhân sự',
      is_partner: false
    },
    {
      id: 3,
      name: 'Org 3',
      tax_code: '1234567890',
      site_url: '',
      industry_ids: [3, 4, 5],
      org_size: 1,
      org_type: 1,
      org_level: 2,
      about: 'About Org 3',
      address: 'P.Tân Phong, Quận 7, TP.HCM',
      jobs: 12,
      logo: '/icons/default-logo-org.svg',
      industry_names: ['Giáo dục và Đào tạo', 'Khoa học và Công nghệ'],
      org_size_name: '50-100 nhân sự',
      is_partner: true
    }
  ],
  total: 30
};

export const orgServices = {
  getOrganizationByCode: p =>
    privateApi(`/job/v1/organizations/detail?${queryString.stringify(p)}`),
  getOrganization: () => privateApi(`/job/v1/recruiters/org-audit/detail`),
  getOrganizationDetail: p =>
    privateApi(`/job/v1/organizations/detail?${queryString.stringify(p)}`),
  getOrganizations: p => {
    const url = `/job/v1/organizations/outstanding?${queryString.stringify(p)}`;
    return getCache(url, () => privateApi(url));
  },
  getOrganizationList: p => {
    // privateApi(`/job/v1/organizations/listing?${queryString.stringify(p)}`),
    return new Promise(resolve => resolve({ success: true, data: data }));
  },

  getOrganizationSuggestions: p =>
    privateApi(`/job/v1/suggests/organizations?${queryString.stringify(p)}`)
};
