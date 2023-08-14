import { publicApi } from "./api";
import { getCache } from "./cache";

export const filterServices = {
  getFilters: p => {
    const url = `/v1/filters/values?${p.param}&v=20230515`;
    return getCache(url, () => publicApi(url));
  },
  getConfig: p => {
    const url = `/listing/v1/filters/values?${p.param}&v=20230515`;
    return getCache(url, () => publicApi(url));
  },
  getValues: p => {
    const url = `https://api-v6.muaban.net/listing/v1/filters/values?path=${p.path}&v=20230515`;
    return getCache(url, () => publicApi(url));
  }
};
