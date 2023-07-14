/* eslint-disable react-hooks/rules-of-hooks */
import { useApi, getApiUrl } from "./api";
import { getBrowserCacheValue } from "./cache";

const usePublicApi = () => {
  return useApi(getApiUrl("/seo"), false);
};

export const footerServices = {
  getFooter: () => {
    const url = "/v1/common/footer";
    return getBrowserCacheValue(url, () => usePublicApi().get(url));
  }
};
