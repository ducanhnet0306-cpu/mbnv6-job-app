import { getCache } from "./cache";
import { publicApi } from "./api";

export const commonServices = {
  getFooter: () => {
    const url = "/job/v1/common/footer";
    return getCache(url, () => publicApi(url));
  },
  getMenuConfig: () => {
    const url = "/job/v1/common/menu-config";
    return getCache(url, () => publicApi(url));
  },
  getJobConfig: () => {
    const url = "/job/v1/common/config";
    return getCache(url, () => publicApi(url));
  },
  getFilterValues: p => {
    const url = `/job/v1/common/filter-values?path=${p.path}`;
    return getCache(url, () => publicApi(url));
  }
};
