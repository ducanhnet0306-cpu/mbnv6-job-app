import { LRUCache } from 'lru-cache';
import { categoryServices, commonServices, locationServices } from './';
import { isBrowser } from '@/utils/common';

const options = {
  max: 1000,
  ttl: 1000 * 60 * 30,
  allowStale: true,
  updateAgeOnGet: false,
  updateAgeOnHas: false,
  fetchMethod: async (key, staleValue, { options, signal }) => {}
};

const cache = new LRUCache(options);

export async function setCache(k, v, o) {
  cache.set(k, v, o);
}

export async function getCache(k, f, o) {
  if (!isBrowser) {
    return await f();
  }

  let resp = cache.get(k);
  if (resp) return resp;
  resp = await f();
  if (resp && resp.success) {
    cache.set(k, resp, o);
  }
  return resp;
}

export async function getCommonConfig() {
  const configTask = getCache(
    'commonServices.getMenuConfig',
    commonServices.getMenuConfig
  );
  const footerTask = getCache(
    'commonServices.getFooter',
    commonServices.getFooter
  );
  const categoryTask = getCache(
    'categoryServices.getConfig',
    categoryServices.getConfig
  );
  const citiesTask = getCache(
    'locationServices.getCities',
    locationServices.getCities
  );

  const [config, footer, categories, cities] = await Promise.all([
    configTask,
    footerTask,
    categoryTask,
    citiesTask
  ]);

  return {
    config: config.data,
    footer: footer.data,
    categories: categories.data,
    cities: cities.data
  };
}

export async function getInitCommonConfig() {
  const configTask = getCache(
    'commonServices.getMenuConfig',
    commonServices.getMenuConfig
  );
  const footerTask = getCache(
    'commonServices.getFooter',
    commonServices.getFooter
  );

  const [config, footer] = await Promise.all([configTask, footerTask]);

  return {
    config: config.data,
    footer: footer.data
  };
}
