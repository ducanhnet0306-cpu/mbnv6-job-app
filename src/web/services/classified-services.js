import query from "query-string";
import { publicApi } from "./api";
import { getCache } from "./cache";

export const classifiedServices = {
  getQuickLinks: p => {
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/quicklinks?${p.param}`;
    return getCache(url, () => publicApi(url));
  },
  getClassified: async p => {
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/listing?${query.stringify(
      p
    )}`;
    var resp = await getCache(url, () => publicApi(url));
    if (resp.success && resp.data.items.length > 0) {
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
    if (resp.success && resp.data.similars.length > 0) {
      var mockup = { ...resp };
      mockup.data.similars = resp.data.similars.map((item, index) => ({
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
    const url = `https://api-v6.muaban.net/listing/v1/classifieds/special?${query.stringify(
      p
    )}`;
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
  },
  getQuickJobs: async p => {
    const items = [];
    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: i + 1,
        title: "Việc làm thời vụ",
        jobCount: 1000 + i,
        url: "/jobs",
        icon_url:
          "https://stagingcdn.muaban.net/banners/thumb-list/2023/07/20/349/4e1433a547a749a8bbf4be34267ec719.png"
      });
    }
    return { success: true, data: { total: 20, items } };
  },
  getUrgentJobs: async p => {
    const items = [];
    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: i + 1,
        city_id: 30,
        district_id: 377,
        category_id: 33,
        subcategory_id: 169,
        category_ids: [33, 169, 43, 2521],
        property_type: 43,
        property_subtype: 2521,
        brand_id: 0,
        title: "Tuyển Nhân Viên Bán Hàng Tiện Lợi Vinmart",
        covers: [
          "https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg"
        ],
        total_images: 9,
        price: 22900000000,
        price_display: "Từ 9 triệu",
        url: "/bat-dong-san/ban-nha-mat-tien/ban-nha-goc-2-mat-tien-so-150-le-duc-tho-p6-gv-id64706708",
        service_id: 16,
        publish_at: "2023-07-21T09:25:30.014+07:00",
        publish_display: "Hôm nay",
        location: "Phường 6, Quận Gò Vấp",
        recruiter_name: "CTCP Mua Bán",
        attributes: [],
        sort: 0,
        recruiter_verified: i % 2 === 0
      });
    }
    return { success: true, data: { total: 20, next_total: 12345, items } };
  },
  getLatestJobs: async p => {
    const items = [];
    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: i + 1,
        city_id: 30,
        district_id: 377,
        category_id: 33,
        subcategory_id: 169,
        category_ids: [33, 169, 43, 2521],
        property_type: 43,
        property_subtype: 2521,
        brand_id: 0,
        title: "Tuyển Nhân Viên Bán Hàng Tiện Lợi Vinmart",
        covers: [
          "https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg"
        ],
        total_images: 9,
        price: 22900000000,
        price_display: "Từ 9 triệu",
        url: "/bat-dong-san/ban-nha-mat-tien/ban-nha-goc-2-mat-tien-so-150-le-duc-tho-p6-gv-id64706708",
        service_id: 16,
        publish_at: "2023-07-21T09:25:30.014+07:00",
        publish_display: "Hôm nay",
        location: "Phường 6, Quận Gò Vấp",
        recruiter_name: "CTCP Mua Bán",
        recruiter_verified: i % 2 === 0,
        attributes: [],
        sort: 0
      });
    }
    return { success: true, data: { total: 20, next_total: 12345, items } };
  }
};
