import { storage } from "../browser/storage";
import { Constant } from "../resources";

const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT;
const isBrowser = typeof window !== "undefined";

export const callApi = async (path, method, body = null, useToken = false) => {
  const headers = { "Content-Type": "application/json" };
  if (isBrowser === true && useToken === true) {
    const token = storage.getCache(Constant.storageKey.token);
    headers["Authorization"] = `Bearer ${token}`;
  }

  const url = `${API_ROOT}${path}`;
  const resp = await fetch(url, { headers, body, method });

  return await resp.json();
};
