import queryString from 'query-string';
import { method, privateApi } from './api';

const data = {
  id: 1,
  tax_code: 123456789,
  site_url: 'https://winmart.vn',
  industry_ids: [1, 2, 3],
  org_size: '100-200 người',
  org_type: 1,
  org_level: 3,
  about:
    'Fullerton Health Fullerton Health is a leading vertically integrated healthcare platform in the Asia Pacific region. Founded in Singapore in 2010, today we own and operate an extensive network of healthcare facilities across 9 markets and partner with established and reputable healthcare providers in the region. We harness these resources to provide affordable and accessible care for all in Asia Pacific.',
  name: 'Công ty TNHH Sinfonia Microtec (Việt Nam)',
  address: '1058 Nguyễn Văn Linh, Khu Phố 1, Phường Tân Phong, Quận 7',
  jobs: 3,
  logo: '/logo/vieclam.svg'
};

const dataOrganization = {
  id: 1,
  is_org: true,
  name: 'Happy Meal',
  address: '455 Trần Hưng Đạo, Quận 1, TP.Hồ Chí Minh',
  tax_code: '456468715575136',
  site_url: 'happymeal.com',
  org_size: 1601,
  industry_ids: [1713, 1714],
  about: `Meta Tech is a provider of technology solutions and services blockchain applications to customers around the world.With the motto of professional and creative operation, the company aims to create a dynamic working environment and bring many benefits for employees. Meta Tech is an organization of employees  who make efforts and contribute to the development of the company and then receive worthy rewards as well as attractive remuneration. The company's operating principle is to focus on harnessing the power of blockchain technology and putting effort into in each project towards competitive quality in the field throughout the world market.`,
  logo: '/logo/vieclam.svg',
  is_verify: false,
  verify_display: 'Chưa xác minh thuộc doanh nghiệp',
  org_type: 1
};

export const jobServices = {
  checkApplied: p =>
    privateApi(`/job/v1/candidates/check-apply?${queryString.stringify(p)}`),
  jobApply: p => privateApi('/job/v1/candidates/apply', method.post, p),
  getUnread: () => privateApi('/job/v1/candidates/recruiter-unread'),
  getCandidateFilter: () =>
    privateApi('/job/v1/candidates/recruiter-apply/filter'),
  getAppliedCandidates: p =>
    privateApi(
      `/job/v1/candidates/recruiter-apply?${queryString.stringify(p)}`
    ),
  getCandidateDetail: p => privateApi(`/job/v1/candidates/${p.id}`),
  updateStatus: p =>
    privateApi(`/job/v1/candidates/${p.id}/status`, method.put, p),
  updateRead: p => privateApi(`/job/v1/candidates/${p.id}/read`, method.put, p),
  getJobServices: () => privateApi('/listing/v1/service-prices/job'),
  buyJob: p => privateApi('/listing/v1/services/buy-job', method.post, p),
  createOrganization: p => privateApi('/job/v1/', method.post, p),
  updateOrganization: p => privateApi(`/job/v1/`, method.put, p),
  getOrganizationByCode: p => privateApi(`/job/v1/${p.id}`, p),
  getOrganization: p => {
    // privateApi(`/job/v1/`)
    return new Promise(resolve =>
      resolve({ success: true, data: dataOrganization })
    );
  },
  getOrganizationDetail: p => {
    // privateApi(`/job/v1/organizations/detail?${queryString.stringify(p)}`)
    return new Promise(resolve => resolve({ success: true, data: data }));
  }
};
