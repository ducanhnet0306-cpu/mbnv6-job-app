/* eslint-disable react-hooks/rules-of-hooks */
import { Constant } from "resources";
import { isBrowser, getBrowserCacheValue } from "./cache";
import { callApi } from "./api";

export const locationServices = {
  getCities: () => {
    if (isBrowser && Object.keys(window._cities || {}).length) {
      return { success: true, response: window._cities };
    }
    const url = "/listing/v1/cities/config";
    return getBrowserCacheValue(url, () =>
      callApi(url, Constant.apiMethod.get)
    );
  }
};
