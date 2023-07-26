import { SplitLine } from "components/common";
import QuickJob from "@/components/home/quick-job";
import HomeSearch from "@/components/home/search";
import Category from "components/home/category";
import { Constant } from "resources";
import {
  bannerServices,
  candidateServices,
  getCommonConfig,
  jobServices,
  recruiterServices
} from "services";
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

      <SpecialJob initSpecialJobs={specialJobs} />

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

Home.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  const quickJobs = await jobServices.getQuickJobs({ offset: 0, limit: 20 });
  const banners = await bannerServices.getBanners({ offset: 0, limit: 5 });
  const specialJobs = await jobServices.getSpecialJobs({
    offset: 0,
    limit: 10
  });
  const urgentJobs = await jobServices.getUrgentJobs({ offset: 0, limit: 6 });
  const latestJobs = await jobServices.getLatestJobs({ offset: 0, limit: 6 });
  const potentialCandidates = await candidateServices.getPotentialCandidates({
    offset: 0,
    limit: 6
  });
  const recruiters = await recruiterServices.getRecruiters({
    offset: 0,
    limit: 7
  });

  return {
    menuConfig,
    footer: commonConfig.footer,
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
