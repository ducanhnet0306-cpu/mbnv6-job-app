import { privateApi } from './api';

export const manageServices = {
  getClassifiedFilters: () =>
    privateApi('/listing/v1/classifieds/my-classified-filters')
};
