import { LRUCache } from "lru-cache";
import {
  categoryServices,
  configServices,
  footerServices,
  locationServices
} from "./";

export const isBrowser = typeof window !== "undefined";

const options = {
  max: 1000,
  ttl: 1000 * 60 * 30,
  allowStale: true,
  updateAgeOnGet: false,
  updateAgeOnHas: false,
  fetch: async (key, staleValue, { options, signal }) => {}
};

const cache = new LRUCache(options);

export async function setCache(k, v, o) {
  cache.set(k, v, o);
}

export async function getCacheValue(k, f, o) {
  let resp = cache.get(k);
  if (resp) return resp;
  resp = await f();
  if (resp && resp.success) {
    cache.set(k, resp, o);
  }
  return resp;
}

export async function getBrowserCacheValue(k, f, o) {
  if (isBrowser) return await getCacheValue(k, f, o);
  return await f();
}

export async function getCommonConfig() {
  const configTask = getCacheValue(
    "configServices.getConfig",
    configServices.getConfig
  );
  const footerTask = getCacheValue(
    "footerServices.getFooter",
    footerServices.getFooter
  );
  const categoryTask = getCacheValue(
    "categoryServices.getConfig",
    categoryServices.getConfig
  );
  const citiesTask = getCacheValue(
    "locationServices.getCities",
    locationServices.getCities
  );

  const [config, footer, categoryConfig, cities] = await Promise.all([
    configTask,
    footerTask,
    categoryTask,
    citiesTask
  ]);

  return { config, footer, categoryConfig, cities };
}
