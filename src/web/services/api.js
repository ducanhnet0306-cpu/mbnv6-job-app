import { isBrowser } from '@/utils/common';
import { storage } from '../browser/storage';
import { Constant } from '../resources';
import { cdnUrlUpload } from '@/utils/cnd-path';

const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT;

if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

export const method = {
  get: 'get',
  post: 'post',
  put: 'put',
  delete: 'delete'
};

const messages = {
  general: 'Có lỗi xảy ra trong quá trình xử lý!',
  notFound: 'Không tìm thấy dữ liệu',
  badRequest: 'Dữ liệu yêu cầu không hợp lệ'
};

const generalError = { code: 'error', message: messages.general };
const callApi = async (path, method, headers, body, isUpload = false) => {
  const url = path.startsWith('https') ? path : `${API_ROOT}${path}`;
  try {
    if (body && !isUpload) {
      body = JSON.stringify(body);
    }
    const resp = await fetch(url, { method, headers, body });

    const status = resp.status;

    const responseText = await resp.text();
    const data = responseText.length > 0 ? JSON.parse(responseText) : null;

    let success = false;
    let error = generalError;

    if (resp.ok) {
      success = true;
    } else if (status === 400) {
      error = data;
    } else if (status === 401) {
      error = data;
    } else if (status === 403) {
      error = data;
    } else if (status === 404) {
      error = data;
    } else if (status >= 500) {
    }

    return success ? { success, data } : { success, error };
  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      console.error('error', url, err);
    }
    return {
      success: false,
      error: { code: 'error', message: err.message || messages.general }
    };
  }
};

export const publicApi = async (path, method = 'get', body = null) => {
  const headers = { 'Content-Type': 'application/json' };
  return await callApi(path, method, headers, body);
};

export const privateApi = async (path, method, body = null) => {
  const headers = { 'Content-Type': 'application/json' };
  if (isBrowser) {
    const token = storage.getCache(Constant.storageKey.token);
    headers['Authorization'] = `Bearer ${token}`;
  }
  return await callApi(path, method, headers, body);
};

export const privateToken = async (path, method, body = null, accToken) => {
  console.log('body: ', body);
  const headers = { 'Content-Type': 'application/json' };
  if (isBrowser) {
    const token = accToken
      ? accToken
      : storage.getCache(Constant.storageKey.token);
    console.log('token: ', token);
    headers['Authorization'] = `Bearer ${token}`;
    console.log('headers: ', headers);
  }
  return await callApi(path, method, headers, body);
};

export const uploadApi = async (prefix, body = null) => {
  const headers = {};
  const url = cdnUrlUpload(prefix) + '/' + prefix;
  return await callApi(url, method.post, headers, body, true);
};

export async function getApiResp(fn, p) {
  const resp = await fn(p);
  if (resp.success) return resp.data;
  return null;
}

export const getQueryString = p => {
  return Object.keys(p)
    .map(key => key + '=' + encodeURI(p[key] ?? ''))
    .join('&');
};

export const uploadApiOrgs = async (prefix, header, body) => {
  const { time, mac, key } = header;
  let headersRequest = {};
  headersRequest = {
    ...headersRequest,
    'file-time': time,
    'file-mac': mac,
    'file-key': key
  };
  const url = cdnUrlUpload('orgs') + prefix;
  return await callApi(url, method.post, headersRequest, body, true);
};
