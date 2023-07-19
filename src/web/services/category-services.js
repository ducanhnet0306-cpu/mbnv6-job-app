/* eslint-disable react-hooks/rules-of-hooks */
import { Constant } from "resources";
import { callApi } from "./api";
import { isBrowser, getBrowserCacheValue } from "./cache";

export const categoryServices = {
  getByParent: p =>
    callApi(
      `/listing/v1/categories/${p.id}/by-parent`,
      Constant.apiMethod.get
    ),
  getConfig: p => {
    if (isBrowser && Object.keys(window._categories || {}).length) {
      return { success: true, response: window._categories };
    }
    const url = "/listing/v1/categories/config";
    return getBrowserCacheValue(url, () =>
      callApi(url, Constant.apiMethod.get)
    );
  }
};
