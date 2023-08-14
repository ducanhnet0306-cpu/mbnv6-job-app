import { callApi } from "./api";

export const candidateServices = {
  getPotentialCandidates: async p => {
    const items = [];
    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: i + 1,
        full_name: "Nguyễn Đặng Thanh Tùng",
        job_types: "Bán hàng và 2 ngành khác",
        age: 25,
        updated: "21/07/2023",
        locations: ["Quận 7", "Quận 4", "Bình Chánh"],
        url: "/candidates/" + (i + 1),
        avatar:
          "https://stagingcdn.muaban.net/banners/2022/12/05/139/eb99c772ec504729959a9fe35a6a4de9.jpg"
      });
    }
    return { success: true, data: { total: 20, next_total: 12345, items } };
  }
};
