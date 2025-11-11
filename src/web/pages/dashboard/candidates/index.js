import { AccountNavigator, AccountWrapper } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import CandidatesContent from '@/components/dashboard/candidates';
import { ButtonSearchWhite } from '@/components/dashboard/candidates/style';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import { commonServices, getCommonConfig, jobServices } from '@/services';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const PAGE_LIMIT = 10;
const defaultPage = 1;

let isUnmounted = false;

const Candidates = ({ citiesConfig }) => {
  const router = useRouter();

  const {
    state: {
      user: { self }
    }
  } = useAppContext();

  const [jobConfig, setJobConfig] = useState({});
  const [candidateFilterConfig, setCandidateFilterConfig] = useState({});
  const [listRecruiter, setListRecruiter] = useState([]);
  const [openSearch, setOpenSearch] = useState(false);
  const [searchValue, setSearchValue] = useState();
  const [params, setParams] = useState({
    job_types: 0,
    classified_id: 0,
    keyword: '',
    read_type: 0,
    page: 1,
    status_ids: []
  });
  const [pagination, setPagination] = useState({
    rowPerPage: PAGE_LIMIT,
    totalRows: 0
  });
  const [loading, setLoading] = useState(false);

  //** Effects */
  useEffect(() => {
    isUnmounted = false;

    return () => {
      isUnmounted = true;
    };
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Profile Employer',
      page_platform: 'Web',
      page_category: 'Quản lý ứng viên',
      user_id: self?.id ?? null
    });
  }, []);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

  useEffect(() => {
    const debouncing = setTimeout(() => {
      if (searchValue !== undefined) {
        getListCandidates(
          { ...params, keyword: searchValue, page: defaultPage },
          true
        );
      }
    }, 300);

    return () => clearTimeout(debouncing);
  }, [searchValue]);

  useEffect(() => {
    if (self?.id > 0) {
      getCandidateFilter();
    }
  }, [self]);

  useEffect(() => {
    let temp = { ...params };

    let data = {};

    if (location.search) {
      const queryParams = queryString.parse(location.search, {
        parseNumbers: true
      });
      const { keyword } = queryString.parse(location.search);

      //** queryParams.status_ids khi chọn 1 opt [Trạng thái] thì type of value là number */
      //** khi chọn trên 1 opt thì type of value của queryParams.status_ids là Array */
      //** nếu queryParams.status_ids là number thì sẽ đổi thành Array */
      if (queryParams.status_ids) {
        if (typeof queryParams.status_ids == 'number') {
          data = {
            ...temp,
            ...queryParams,
            keyword: keyword,
            status_ids: [queryParams.status_ids]
          };
        } else {
          data = {
            ...temp,
            ...queryParams,
            keyword: keyword,
            status_ids: queryParams.status_ids
          };
        }
      } else {
        data = {
          ...temp,
          ...queryParams,
          keyword: keyword
        };
      }

      setParams(data);
      getListCandidates(data, true);
    } else {
      getListCandidates(params, true);
    }
  }, []);

  //** Functions */
  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getCandidateFilter = async () => {
    const resp = await jobServices.getCandidateFilter();
    if (resp.success) {
      setCandidateFilterConfig(resp.data);
    }
  };

  const getListCandidates = async (data, fetchWhenMount = false) => {
    setLoading(true);
    const query = {
      ...data,
      offset: (data.page - 1) * PAGE_LIMIT,
      limit: PAGE_LIMIT,
      site_id: Constant.siteId
    };

    setParams(data);

    let convertParams = resetQuery(query);
    const resp = await jobServices.getAppliedCandidates(convertParams);

    if (isUnmounted) return;

    if (resp.success) {
      setListRecruiter(resp.data.items);
      setPagination({ ...pagination, totalRows: resp.data.total });
    } else {
      toast.error(resp.error?.message);
    }

    setLoading(false);

    if (fetchWhenMount) {
      router.replace(
        {
          pathname: Resources.pages.manageCandidates,
          query: queryString.stringify(convertParams)
        },
        null,
        { shallow: true }
      );
    } else {
      router.push(
        {
          pathname: Resources.pages.manageCandidates,
          query: queryString.stringify(convertParams)
        },
        null,
        { shallow: true }
      );
    }
  };

  const resetQuery = object => {
    let temp = { ...object };
    for (const key in temp) {
      if (!temp[key]) delete temp[key];
    }

    // query.key của phần login, nếu page có key trong query (khác check login) cần dùng tên khác.
    if (temp.key) {
      delete temp.key;
    }

    return temp;
  };

  const onPageChange = async newPage => {
    getListCandidates({
      ...params,
      page: newPage
    });

    window.scroll(0, 0);
  };

  const btnRight = () => {
    return (
      <ButtonSearchWhite type="button" onClick={() => setOpenSearch(true)} />
    );
  };

  const onBack = () => {
    router.push(Resources.pages.employer);
  };

  const filter = data => {
    setParams(data);
    getListCandidates(data, true);
  };

  return (
    <>
      <Meta title="Quản lý ứng viên" />

      <AccountWrapper bgMobileWhite={true}>
        <AccountNavigator
          title="Quản lý ứng viên"
          btnLeft={true}
          btnRight={btnRight}
          onPrev={onBack}
        />

        <CandidatesContent
          jobConfig={jobConfig}
          params={params}
          setParams={filter}
          listRecruiter={listRecruiter}
          setListRecruiter={setListRecruiter}
          pagination={pagination}
          onPageChange={onPageChange}
          candidateFilterConfig={candidateFilterConfig}
          openSearch={openSearch}
          setOpenSearch={setOpenSearch}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          citiesConfig={citiesConfig}
          loading={loading}
        />
      </AccountWrapper>
    </>
  );
};

Candidates.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true
    },
    sidebar: true,
    footer: false,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

Candidates.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    citiesConfig: commonConfig.cities
  };
};

export default Candidates;
