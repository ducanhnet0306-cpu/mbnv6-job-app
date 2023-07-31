/* eslint-disable react-hooks/rules-of-hooks */
import { getCache } from "./cache";
import { publicApi } from "./api";

export const footerServices = {
  getFooter: () => {
    const url = "/seo/v1/common/footer";
    return getCache(url, () => publicApi(url));
  }
};
