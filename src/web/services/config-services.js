import { useApi, getApiUrl } from "./api";
import { getBrowserCacheValue } from "./cache";

const usePublicApi = () => {
  return useApi(getApiUrl("/listing"), false);
};

export const configServices = {
  getConfig: () => {
    const url = "/v1/common/config";
    return getBrowserCacheValue(url, () => usePublicApi().get(url));
  }
};
