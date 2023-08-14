import { publicApi } from "./api";
import { getCache } from "./cache";

export const configServices = {
  getConfig: () => {
    const url = "https://api-v6.muaban.net/listing/v1/common/config";
    return getCache(url, () => publicApi(url));
  }
};
