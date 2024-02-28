import queryString from 'query-string';
import { privateApi } from './api';

export const manageServices = {
  getClassifiedFilters: () =>
    privateApi('/listing/v1/classifieds/my-classified-filters'),
  getClassifiedStatistic: p =>
    privateApi(
      `/listing/v1/classifieds/my-classifieds-statistic?${queryString.stringify(
        p
      )}`
    ),
  getClassifieds: p =>
    privateApi(
      `/listing/v1/classifieds/my-classifieds?${queryString.stringify(p)}`
    )
};
