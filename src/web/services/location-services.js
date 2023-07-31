/* eslint-disable react-hooks/rules-of-hooks */
import { isBrowser, getCache } from "./cache";
import { publicApi } from "./api";

export const locationServices = {
  getCities: () => {
    if (isBrowser && Object.keys(window._cities || {}).length) {
      return { success: true, response: window._cities };
    }
    const url = "/listing/v1/cities/config";
    return getCache(url, () =>
      publicApi(url)
    );
  }
};
