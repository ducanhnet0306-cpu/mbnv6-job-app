import query from 'query-string';
import { privateApi, publicApi } from './api';
import { getCache } from './cache';

export const classifiedServices = {
  getQuickLinks: p => {
    const url = `/job/v1/classifieds/quicklinks?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  getClassifieds: p => {
    const url = `/job/v1/classifieds/listing?${query.stringify(p, {
      encode: false
    })}`;
    return getCache(url, () => publicApi(url));
  },
  getSpecials: p => {
    const url = `/listing/v1/classifieds/special?site_id=3&${query.stringify(
      p
    )}`;
    //return getCache(url, () => publicApi(url));
    const items = [];
    for (let i = 0; i < p.limit; i++) {
      items.push({
        id: i + 1959,
        city_id: 30,
        district_id: 377,
        category_id: 33,
        subcategory_id: 169,
        category_ids: [33, 169, 43, 2521],
        property_type: 43,
        property_subtype: 2521,
        brand_id: 0,
        job_types: [4, 5, 7],
        job_company_name: i % 2 === 0 ? 'CTCP MBN ' : '',
        job_company_avatar: '/images/default-avatar.png',
        title: 'Tuyển Nhân Viên Bán Hàng Tiện Lợi Vinmart',
        covers:
          i % 2 === 0
            ? [
                'https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg',
                'https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg',
                'https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg',
                'https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg'
              ]
            : [],
        total_images: 9,
        price: 22900000000,
        price_display: 'Từ 9 triệu',
        url: '/tim-viec-lam-tai-quan-ba-dinh-ha-noi/nhan-vien-sale-tu-vannhan-vien-sale-tu-van-id1959',
        service_id: 16,
        publish_at: '2023-07-21T09:25:30.014+07:00',
        publish_display: 'Hôm nay',
        location: 'Phường 6, Quận Gò Vấp',
        recruiter_name: 'CTCP Mua Bán',
        attributes: [],
        sort: 0,
        recruiter_verified: i % 2 === 0
      });
    }
    return new Promise(r =>
      r({ success: true, data: { total: 20, next_total: 12345, items } })
    );
  },
  getDetail: p => {
    const url = `/listing/v1/classifieds/${p.id}/job`;
    return getCache(url, () => publicApi(url));
  },
  getSimilars: p => {
    const url = `/job/v1/classifieds/similar?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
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
        title: 'Tuyển Nhân Viên Bán Hàng Tiện Lợi Vinmart',
        covers: [
          'https://cloud.muaban.net/images/thumb-glist/2022/07/05/310/f0e04532183b422ab8ef69854caf4bdb.jpg'
        ],
        total_images: 9,
        price: 22900000000,
        price_display: 'Từ 9 triệu',
        url: '/bat-dong-san/ban-nha-mat-tien/ban-nha-goc-2-mat-tien-so-150-le-duc-tho-p6-gv-id64706708',
        service_id: 16,
        publish_at: '2023-07-21T09:25:30.014+07:00',
        publish_display: 'Hôm nay',
        location: 'Phường 6, Quận Gò Vấp',
        recruiter_name: 'CTCP Mua Bán',
        attributes: [],
        sort: 0,
        recruiter_verified: i % 2 === 0
      });
    }
    return { success: true, data: { total: 20, next_total: 12345, items } };
  },
  getLatestJobs: () => {
    const url = `/job/v1/classifieds/latest`;
    return getCache(url, () => publicApi(url));
  },
  getApplied: p =>
    privateApi(`/job/v1/classifieds/applied-listing?${query.stringify(p)}`),
  getProfile: p => publicApi(`/listing/v1/users/${p.id}/profile`)
};
