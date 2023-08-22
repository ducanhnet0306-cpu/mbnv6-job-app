import { publicApi } from "./api";
import { getCache } from "./cache";

export const recruiterServices = {
  getRecruiterJobPosting: () => {
    const url = `/job/v1/recruiters/job-posting`;
    return getCache(url, () => publicApi(url));
  }
};
