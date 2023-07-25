import { SplitLine } from "components/common";
import QuickJob from "@/components/home/quick-job";
import HomeSearch from "@/components/home/search";
import Category from "components/home/category";
import { Constant } from "resources";
import { getCommonConfig } from "services";
import SlickStyle from "@/styles/slick";
import Banner from "@/components/home/banner";
import SpecialJob from "@/components/home/special-job";
import UrgentJob from "@/components/home/urgent-job";
import LatestJob from "@/components/home/latest-job";
import PotentialCandidate from "@/components/home/potential-candidate";
import Recruiter from "@/components/home/recruiter";

const Home = props => {
  const {
    quickJobs,
    banners,
    specialJobs,
    urgentJobs,
    latestJobs,
    potentialCandidates,
    recruiters
  } = props;

  return (
    <>
      <SlickStyle />

      <HomeSearch
        cover="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/297/a0308993db3f4b9397641f213bc075d7.png"
        coverMobile="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/364/410cc3d20c1148238fdd4947db24864a.png"
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <Category />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <QuickJob
        title="Tìm việc nhanh theo ngành nghề"
        items={quickJobs?.items || []}
      />

      <Banner items={banners || []} />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <SpecialJob
        title="Việc làm nổi bật"
        items={specialJobs?.items || []}
        next_total={specialJobs?.next_total}
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <UrgentJob
        title="Tuyển gấp"
        items={urgentJobs?.items || []}
        total={urgentJobs?.total}
        next_total={urgentJobs?.next_total}
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <LatestJob
        title="Việc làm mới nhất"
        items={latestJobs?.items || []}
        total={latestJobs?.total}
        next_total={latestJobs?.next_total}
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <PotentialCandidate
        title="Ứng viên tiềm năng"
        items={potentialCandidates?.items || []}
        total={potentialCandidates?.total}
        next_total={potentialCandidates?.next_total}
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <Recruiter
        title="Doanh nghiệp đang tuyển"
        items={recruiters?.items || []}
        total={recruiters?.total}
        next_total={recruiters?.next_total}
      />

      <SplitLine heightMobile={15} heightDesktop={20} />
    </>
  );
};

Home.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: true,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true,
  test: true
};

const getQuickJobs = async () => {
  const items = [];
  const formatter = new Intl.NumberFormat();
  for (let i = 0; i < 10; i++) {
    items.push({
      id: i + 1,
      title: "Việc làm thời vụ",
      jobCount: formatter.format(1000 + i),
      url: "/jobs",
      icon_url:
        "https://stagingcdn.muaban.net/banners/thumb-list/2023/07/20/349/4e1433a547a749a8bbf4be34267ec719.png"
    });
  }
  return { total: 20, items };
};

const getBanners = async () => {
  const resp = [];
  for (let i = 0; i < 5; i++) {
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
  return resp;
};

const getSpecialJobs = async () => {
  const items = [];

  for (let i = 0; i < 10; i++) {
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
      title: "CẦN TUYỂN KẾ TOÁN KHO- NỘI BỘ",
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
      attributes: [
        {
          value: "69 m²"
        },
        {
          value: "6 PN"
        },
        {
          value: "6 WC"
        }
      ],
      sort: 0
    });
  }
  return { total: 20, next_total: 72, items };
};

const getUrgentJobs = async () => {
  const items = [];

  for (let i = 0; i < 6; i++) {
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
};

const getLatestJobs = async () => {
  const items = [];

  for (let i = 0; i < 6; i++) {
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
};

const getPotentialCandidates = async () => {
  const items = [];

  for (let i = 0; i < 6; i++) {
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
  return { total: 20, next_total: 12345, items };
};

const getRecruiters = async () => {
  const items = [];

  for (let i = 0; i < 7; i++) {
    items.push({
      id: i + 1,
      full_name: "Nguyễn Đặng Thanh Tùng",
      url: "/recruiters/" + (i + 1),
      total_job: i + 1,
      avatar:
        "https://stagingcdn.muaban.net/banners/2022/12/05/139/eb99c772ec504729959a9fe35a6a4de9.jpg"
    });
  }
  return { total: 20, next_total: 12345, items };
};

Home.getInitialProps = async () => {
  const resp = await getCommonConfig();
  const menuConfig = resp.config;

  const quickJobs = await getQuickJobs();
  const banners = await getBanners();
  const specialJobs = await getSpecialJobs();
  const urgentJobs = await getUrgentJobs();
  const latestJobs = await getLatestJobs();
  const potentialCandidates = await getPotentialCandidates();
  const recruiters = await getRecruiters();

  return {
    menuConfig,
    footer: resp.footer,
    quickJobs,
    banners,
    specialJobs,
    urgentJobs,
    latestJobs,
    potentialCandidates,
    recruiters
  };
};

export default Home;
