import { callApi } from "./api";

export const bannerServices = {
  getBanners: async p => {
    const resp = [];
    for (let i = 0; i < p.limit; i++) {
      resp.push({
        id: i + 1,
        site_id: 1,
        page: "home",
        code: "home-top",
        name: "tăng x15 lần khả năng tiếp cận",
        title: "tăng x15 lần khả năng tiếp cận",
        url: "https://muaban.net/wiki/dich-vu-day-tin-muabannet/?itm_source=Banner&itm_medium=Promotion&itm_campaign=TB",
        ga_category: "",
        ga_action: "",
        no_follow: false,
        target_blank: true,
        publish: true,
        publish_at: "0001-01-01T00:00:00+07:06",
        expired_at: "0001-01-01T00:00:00+07:06",
        sort: 0,
        media_type: "image",
        media_url:
          "https://cloud.muaban.net/banners/2023/05/31/177/3d29c2a935684f248ee53f31b9d226bc.jpg",
        media_tablet_url:
          "https://cloud.muaban.net/banners/2023/05/31/173/bc9e252a2ef3461e83500c7456bbf2c9.jpg",
        media_mobile_url:
          "https://cloud.muaban.net/banners/2023/05/31/177/03fb1b36ed404675929e37b34ddef656.jpg",
        width: 100,
        height: 100,
        description: "tăng x15 lần khả năng tiếp cận",
        created_by: 3085458,
        updated_by: 0,
        created: "2023-05-31T14:17:40.901488+07:00",
        updated: "2023-05-31T17:10:38.813759+07:00"
      });
    }
    return { success: true, data: resp };
  }
};
