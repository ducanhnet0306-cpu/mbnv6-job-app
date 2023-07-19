/* eslint-disable react-hooks/rules-of-hooks */
import { Constant } from "resources";
import { getBrowserCacheValue } from "./cache";
import { callApi } from "./api";

export const footerServices = {
  getFooter: () => {
    const url = "/seo/v1/common/footer";
    return getBrowserCacheValue(url, () =>
      callApi(url, Constant.apiMethod.get)
    );
  }
};
