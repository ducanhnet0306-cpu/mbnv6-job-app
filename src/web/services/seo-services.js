import { publicApi } from "./api";
import { getCache } from "./cache";

export const seoServices = {
  getSeo: p => {
    const url = `/seo/v1/seo/${p.page}`;
    return getCache(url, () => publicApi(url));
  }
};
