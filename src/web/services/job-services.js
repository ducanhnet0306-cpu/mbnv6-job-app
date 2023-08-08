import { callApi } from "./api";

export const jobServices = {
  getSpecialJobs: async p => {
    const items = [];

    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: "" + i + new Date().getTime(),
        city_id: 30,
        district_id: 377,
        category_id: 33,
        subcategory_id: 169,
        category_ids: [33],
        property_type: 43,
        property_subtype: 2521,
        brand_id: 0,
        title: "CẦN TUYỂN KẾ TOÁN KHO - NỘI BỘ",
        covers: [
          "https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg"
        ],
        total_images: 9,
        price: 22900000000,
        price_display: "20 triệu",
        url: "/bat-dong-san/ban-nha-mat-tien/ban-nha-goc-2-mat-tien-so-150-le-duc-tho-p6-gv-id64706708",
        service_id: 16,
        publish_at: "2023-07-21T09:25:30.014+07:00",
        publish_display: "Hôm nay",
        location: "Phường 6, Quận Gò Vấp",
        recruiter_name: "CTCP Mua Bán",
        attributes: [],
        sort: 0
      });
    }
    return { total: 20, next_total: 72, items };
    // return callApi(`/jobs/v1/jobs/special-jobs?offset=${p.offset}&limit=${p.limit}`);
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
    return { total: 20, items };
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
    return { total: 20, next_total: 12345, items };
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
    return { total: 20, next_total: 12345, items };
  }
};
