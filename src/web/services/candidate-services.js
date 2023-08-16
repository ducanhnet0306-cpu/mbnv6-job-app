import { publicApi } from "./api";
import { getCache } from "./cache";

export const candidateServices = {
  getPotentialCandidates: () => {
    const url = `/job/v1/jobseekers/potential`;
    return getCache(url, () => publicApi(url));
  }
};
