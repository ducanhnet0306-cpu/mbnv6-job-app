import queryString from 'query-string';
import { method, privateApi } from './api';
import { getCache } from './cache';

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
  getOrganizationList: p =>
    privateApi(`/job/v1/organizations/listing?${queryString.stringify(p)}`),

  getOrganizationSuggestions: p =>
    privateApi(`/job/v1/suggests/organizations?${queryString.stringify(p)}`)
};
