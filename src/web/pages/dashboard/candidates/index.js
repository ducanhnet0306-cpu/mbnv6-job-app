import AccountInfoSidebar from '@/components/account/account-info/sidebar';
import {
  AccountContainer,
  AccountContentMain,
  AccountContentWrapper,
  AccountNavigator,
  AccountWrapper,
  PageSectionGap
} from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import CandidatesContent from '@/components/dashboard/candidates';
import { ButtonSearchWhite } from '@/components/dashboard/candidates/style';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant, Resources } from '@/resources';
import { commonServices, getCommonConfig, jobServices } from '@/services';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import React, { useEffect, useState } from 'react';

const PAGE_LIMIT = 10;

const Candidates = ({ citiesConfig, menuConfig, config }) => {
  const router = useRouter();

  const {
    state: {
      user: { self, authorized }
    },
    dispatch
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

  //** Effects */
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Profile Employer',
      page_platform: 'Web',
      page_category: 'Quản lý ứng viên'
    });

    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

  useEffect(() => {
    setParams({ ...params, keyword: searchValue });
  }, [searchValue]);

  useEffect(() => {
    if (self?.id > 0) {
      getCandidateFilter();
    }
  }, [self]);

  useEffect(() => {
    let temp = { ...params };
    const queryParams = queryString.parse(location.search, {
      parseNumbers: true
    });

    const { keyword } = queryString.parse(location.search);

    //** queryParams.status_ids khi chọn 1 opt [Trạng thái] thì type of value là number */
    //** khi chọn trên 1 opt thì type of value của queryParams.status_ids là Array */
    //** nếu queryParams.status_ids là number thì sẽ đổi thành Array */
    if (queryParams.status_ids) {
      if (typeof queryParams.status_ids == 'number') {
        setParams({
          ...temp,
          ...queryParams,
          keyword: keyword,
          status_ids: [queryParams.status_ids]
        });
      } else {
        setParams({
          ...temp,
          ...queryParams,
          keyword: keyword,
          status_ids: queryParams.status_ids
        });
      }
    } else {
      setParams({
        ...temp,
        ...queryParams,
        keyword: keyword
      });
    }
  }, []);

  useEffect(() => {
    if (authorized) {
      const delayFetchData = setTimeout(() => {
        let convertParams = resetQuery(params);
        router.push(
          {
            pathname: '/dashboard/candidates',
            query: convertParams
          },
          undefined,
          { shallow: true }
        );

        getListCandidates(convertParams);
      }, 300);

      return () => clearTimeout(delayFetchData);
    }
  }, [params, authorized]);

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

  const getListCandidates = async (data = {}) => {
    const query = {
      ...data,
      offset: (params.page - 1) * PAGE_LIMIT,
      limit: PAGE_LIMIT,
      site_id: Constant.siteId
    };
    const resp = await jobServices.getAppliedCandidates(query);

    if (resp.success) {
      setListRecruiter(resp.data.items);
      setPagination({ ...pagination, totalRows: resp.data.total });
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

  const onPageChange = newPage => {
    setParams({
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
    router.back();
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
        <AccountContainer paddingMobileZero={true}>
          <AccountContentWrapper>
            <AccountInfoSidebar
              data={self}
              displayPC={true}
              displayMobile={false}
              menuConfig={menuConfig}
              authorized={authorized}
              config={config}
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
            />

            <AccountContentMain>
              <PageSectionGap
                style={{
                  margin: '0 auto',
                  maxWidth: 1093,
                  width: '100%'
                }}
              >
                <CandidatesContent
                  jobConfig={jobConfig}
                  params={params}
                  setParams={setParams}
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
                />
              </PageSectionGap>
            </AccountContentMain>
          </AccountContentWrapper>
        </AccountContainer>
      </AccountWrapper>
    </>
  );
};

Candidates.config = {
  auth: true,
  layout: Constant.layout.style.common,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: true,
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
