/* eslint-disable react-hooks/rules-of-hooks */
import { isBrowser } from "@/utils/common";
import { publicApi } from "./api";
import { getCache } from "./cache";

export const categoryServices = {
  getByParent: p => publicApi(`/listing/v1/categories/${p.id}/by-parent`),
  getConfig: p => {
    if (isBrowser && Object.keys(window._categories || {}).length) {
      return { success: true, response: window._categories };
    }
    const url = "/listing/v1/categories/config";
    return getCache(url, () => publicApi(url));
  }
};
