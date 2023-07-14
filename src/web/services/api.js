import { storage } from "../browser/storage";
import { Constant, Resources } from "../resources";

const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT;
const SERVER_API_ROOT = process.env.NEXT_PUBLIC_SERVER_API_ROOT;

const isBrowser = typeof window !== "undefined";

export const useApi = (baseUrl, useToken = false) => {
  const client = new http(baseUrl);

  client.interceptors.request = async request => {
    if (isBrowser === true && useToken === true) {
      const token = storage.getCache(Constant.storageKey.token);
      request.headers = {
        ...request.headers,
        Authorization: `Bearer ${token}`
      };
    }

    return request;
  };

  client.interceptors.response = async response => {
    try {
      if (response.status == 400) {
        return {
          response: { message: Resources.badRequest },
          error: await response.json(),
          success: false
        };
      }
      if (response.status == 401) {
        return {
          response: { message: Resources.auth.authorize },
          error: { message: Resources.auth.authorize },
          success: false
        };
      }

      if (response.status == 403) {
        return {
          response: { message: Resources.auth.forbidden },
          error: await response.json(),
          success: false
        };
      }

      if (response.status == 404) {
        return {
          response: { message: Resources.notFound },
          error: await response.json(),
          success: false
        };
      }
      if (response.status >= 500) {
        return {
          response: { message: Resources.notFound },
          error: await response.json(),
          success: false
        };
      }

      if (!response.ok && response.status !== 400) {
        return Promise.reject(response);
      }

      const content = await response.text();
      const json = content.length > 0 ? JSON.parse(content) : {};

      return { response: json, success: response.ok };
    } catch (error) {
      // underlying logic error. Eg: json parse error
      // return Promise.reject(error.message);
      return {
        error: error.message || "Something bad happened",
        response: { message: Resources.generalError }
      };
    }
  };

  return client;
};

class http {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  interceptors = {
    request: undefined,
    response: undefined
  };

  createRequestWithInterceptor = async (method, body = undefined) => {
    const request = {
      method: method,
      headers: { "Content-Type": "application/json" }
    };
    if (body) request.body = JSON.stringify(body);
    if (typeof this.interceptors.request === "function") {
      return await this.interceptors.request(request);
    }
    return request;
  };

  createRequestWithInterceptorUpload = async (method, body = undefined) => {
    const request = {
      method: method
    };
    if (body) request.body = body;
    if (typeof this.interceptors.request === "function") {
      return await this.interceptors.request(request);
    }
    return request;
  };

  fetchWithInterceptor = async (url, request) => {
    if (typeof this.interceptors.response === "function")
      return await fetch(url, request).then(this.interceptors.response);
    return await fetch(this.baseUrl + pathAndQuery, request);
  };

  get = async pathAndQuery => {
    const request = await this.createRequestWithInterceptor("GET");
    return await this.fetchWithInterceptor(
      this.baseUrl + pathAndQuery,
      request
    );
  };

  post = async (pathAndQuery, body) => {
    const request = await this.createRequestWithInterceptor("POST", body);
    return await this.fetchWithInterceptor(
      this.baseUrl + pathAndQuery,
      request
    );
  };

  put = async (pathAndQuery, body) => {
    const request = await this.createRequestWithInterceptor("PUT", body);
    return await this.fetchWithInterceptor(
      this.baseUrl + pathAndQuery,
      request
    );
  };

  delete = async (pathAndQuery, body) => {
    const request = await this.createRequestWithInterceptor("DELETE", body);
    return await this.fetchWithInterceptor(
      this.baseUrl + pathAndQuery,
      request
    );
  };

  upload = async (pathAndQuery, body) => {
    const request = await this.createRequestWithInterceptorUpload("POST", body);
    return await this.fetchWithInterceptor(
      this.baseUrl + pathAndQuery,
      request
    );
  };
}

export const getApiUrl = p => {
  return (isBrowser ? API_ROOT : SERVER_API_ROOT || API_ROOT) + (p || "");
};

export const callApi = async (fn, p) => {
  const resp = await fn(p);
  if (resp.success) return resp.response;
  return null;
};
