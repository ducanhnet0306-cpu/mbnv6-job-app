import { Constant } from "resources";
import { callApi } from "./api";
import { getBrowserCacheValue } from "./cache";

export const configServices = {
  getConfig: () => {
    const url = "/listing/v1/common/config";
    return getBrowserCacheValue(url, () =>
      callApi(url, Constant.apiMethod.get)
    );
  }
};
