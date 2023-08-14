import { callApi } from "./api";

export const recruiterServices = {
  getRecruiters: async p => {
    const items = [];
    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: i + 1,
        full_name: "Nguyễn Đặng Thanh Tùng",
        url: "/recruiters/" + (i + 1),
        total_job: i + 1,
        avatar:
          "https://stagingcdn.muaban.net/banners/2022/12/05/139/eb99c772ec504729959a9fe35a6a4de9.jpg"
      });
    }
    return { success: true, data: { total: 20, next_total: 12345, items } };
  }
};
