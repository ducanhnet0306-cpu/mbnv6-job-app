import { storage } from "../browser/storage";
import { Constant } from "../resources";

const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT;
const isBrowser = typeof window !== "undefined";

export const method = {
  get: "get",
  post: "post",
  put: "put",
  delete: "delete"
}

const messages = {
  general: "Có lỗi xảy ra trong quá trình xử lý!",
  notFound: "Không tìm thấy dữ liệu",
  badRequest: "Dữ liệu yêu cầu không hợp lệ",
}


const callApi = async (path, method, headers, body) => {
  const url = `${API_ROOT}${path}`;
  const resp = await fetch(url, { method, headers, body });
  const status = resp.status;
  const data = await resp.json();
  let success = false;
  let error = { code: "error", message: messages.general };

  if (resp.ok) {
    success = true;
  }
  else if (status === 400) {
    error = data;
  }
  else if (status === 401) {
    error = data;
  }
  else if (status === 403) {
    error = data;
  }
  else if (status === 404) {
    error = data;
  }
  else if (status >= 500) {
  }

  return success ? { success, data } : { success, error };
};

export const publicApi = async (path, method = "get") => {
  const headers = { "Content-Type": "application/json" };
  return await callApi(path, method, headers, null);
};

export const privateApi = async (path, method, body = null) => {
  const headers = { "Content-Type": "application/json" };
  if (isBrowser) {
    const token = storage.getCache(Constant.storageKey.token);
    headers["Authorization"] = `Bearer ${token}`;
  }
  return await callApi(path, method, headers, body);
};
