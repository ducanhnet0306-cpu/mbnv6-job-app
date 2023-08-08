import { publicApi } from "./api";
import { getCache } from "./cache";

export const classifiedServices = {
  getQuickLinks: p => {
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/quicklinks?${p.param}`;
    return getCache(url, () => publicApi(url));
  },
  getClassified: async p => {
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/listing?${p.param}&limit=${p.limit}&offset=${p.offset}`;
    var resp = await getCache(url, () => publicApi(url));
    if (resp.success) {
      var mockup = { ...resp };
      mockup.data.items = resp.data.items.map((item, index) => ({
        ...item,
        recruiter_verified: index % 2 === 0,
        recruiter_name: "CTCP MBN",
        salary_display: "9 triệu/ tháng",
        is_urgent: index % 2 === 0
      }));
      return mockup;
    }
    return resp;
  },
  getSpecial: async p => {
    const url =
      `https://api-v6.muaban.net/listing/v1/classifieds/special?offset=${p.offset}${p.param}` +
      (p.limit ? `&limit=${p.limit}` : "");
    var resp = await getCache(url, () => publicApi(url));
    if (resp.success) {
      var mockup = { ...resp };
      mockup.data.items = resp.data.items.map(item => ({
        ...item,
        recruiter_verified: true,
        recruiter_name: "CTCP MBN",
        salary_display: "9 triệu/ tháng"
      }));
      return mockup;
    }
    return resp;
  },
  getDetail: async p => {
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/${p.id}/detail`;
    const resp = await getCache(url, () => publicApi(url));
    if (resp.success) {
      resp.data.submission_expired_display = "20/11/2023";
      resp.data.company_avatar =
        "https://cloud.muaban.net/images/thumb-avatar/2023/07/24/256/8725773517a4463b84adbff2d8644521.jpg";
      resp.data.company_name = "CÔNG TY CP MBN";
      resp.data.compary_verified = true;
      resp.data.company_url = "http://localhost";
      resp.data.allow_message = true;
      resp.data.allow_call = true;
    }

    return resp;
  },
  getSimilar: p => {
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/similar${p.param}`;
    return getCache(url, () => publicApi(url));
  }
};
