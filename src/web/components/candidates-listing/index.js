import React, { useCallback, useEffect, useState } from 'react';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import CandidatesFilter from './filter/candidates-filter';
import { Constant, Resources } from '@/resources';
import {
  filterServices,
  getApiResp,
  invoiceServices,
  jobServices,
  jobseekerServices,
  recruiterServices,
  userServices
} from '@/services';
import CandidateListing from './listing';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import {
  CandidatesContent,
  CandidatesContentWrapper,
  ContentSEO,
  ListingContent,
  ListingMain,
  ListingTitle,
  TopWrapper
} from './style';
import { getCandidateGA } from '@/utils/ga';
import { userAction } from '@/context/actions/user-action';
import {
  convertArrayToStringFromObject,
  convertObjectToObjectByID,
  getHash,
  scrollToTopSmoothly
} from '@/utils/common';
import { toast } from 'react-toastify';
import { Breadcrumb, SplitLine } from '../common';
import SEO from '../common/seo';
import ListingPagination from '../listing/pagination';
import { defaultValueCandidate } from './data';

const defaultQuantity = 5;

let isUnmounted = false;

const fieldCheckGetValues = [
  { one: 'job_type', any: 'job_types', default: 'job_types' },
  { one: 'district_id', any: 'districts', default: 'district_id' }
];

const getPages = page => {
  let arr = [];
  for (let i = 1; i <= page; i++) {
    arr.push(i);
  }
  return arr;
};

const convertArrayParam = (param, defaultValues = []) => {
  if (param) {
    return Array.isArray(param) ? param : [param];
  }
  return defaultValues;
};

const getUrl = f => {
  return (
    f.url +
    ` ${f?.sub_url ? f?.sub_url : ''}` +
    (f.query !== '' ? '?' + f.query : '')
  );
};
const CandidatesListing = props => {
  const router = useRouter();

  const { query } = router;
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  const {
    jobFilterConfig,
    citiesConfig,
    filterConfig,
    jobConfig,
    seo,
    filterValues,
    jobSeekerList
  } = props;

  const jobTypesQuery = useCallback(() =>
    Array.isArray(query?.sort_types)
      ? [...query?.sort_types].map(Number)
      : [Number(query?.sort_types)]
  );

  const paramsInit = {
    ...defaultValueCandidate,
    ...convertObjectToObjectByID(filterValues?.filters),
    sort_types: query?.sort_types
      ? jobTypesQuery()
      : defaultValueCandidate.sort_types
  };

  //** Nên setParams trong onSubmit ở những component được truyền setParams để tránh lỗi ngoài ý muốn */
  const [params, setParams] = useState({
    ...paramsInit
  });
  //---------//
  const [jobSeekers, setJobSeekers] = useState(
    jobSeekerList || { items: [], total: 0, similars: [] }
  );
  // const [loading, setLoading] = useState(true);
  const [openPaidInvoiceSuccess, setOpenPaidInvoiceSuccess] = useState(false);
  const [totalView, setTotalView] = useState(0);
  const [openBuyView, setOpenBuyView] = useState(false);
  const [invoiceId, setInvoiceId] = useState(0);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [currentPage, setCurrentPage] = useState(+query.page || 1);
  // displayServices là danh sách service có khuyến mãi.
  const [displayServices, setDisplayServices] = useState([]);
  const [quantity, setQuantity] = useState(1);

  // Location hash for paging.
  const hashPath = getHash(router.asPath);
  const hashPage = Math.max(1, parseInt(hashPath.page || 1));

  const [seoData, setSeoData] = useState(seo || null);
  const [currentFilterValues, setCurrentFilterValues] = useState(
    filterValues || {
      url: '',
      query: '',
      filters: {},
      links: [],
      breadcrumbs: []
    }
  );

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Listing',
      page_platform: 'Web',
      page_category: 'Candidates'
    });
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    setJobSeekers(jobSeekerList);
    const page = Math.max(1, +query.page || 1);
    if (page != currentPage) {
      setCurrentPage(page);
    }
  }, [router]);

  // useEffect(() => {
  //   if (location.hash) {
  //     const data = queryString.parse(location.hash, { parseNumbers: true });
  //     if (data.invoice_id) {
  //       setInvoiceId(data.invoice_id);
  //       delete data.invoice_id;
  //     }

  //     const job_types = convertArrayParam(data.job_types);
  //     const district_id = convertArrayParam(data.district_id);
  //     const sort_types = convertArrayParam(data.sort_types, [802]);

  //     const hashParams = { ...data, sort_types, job_types, district_id };

  //     setSelectedUserId(hashParams?.user_id || null);

  //     setParams(hashParams);

  //     const pages = getPages(hashPage);
  //     getJobseekersAtPage(pages, hashParams);
  //   } else {
  //     console.log('params >>>', params);

  //     // getJobSeekers(params, true);
  //   }
  // }, []);

  useEffect(() => {
    isUnmounted = false;

    return () => {
      isUnmounted = true;
    };
  }, []);

  useEffect(() => {
    // Đã đăng nhập và có mã hóa đơn thì cần check thanh toán và set invoice = 0 để k
    // check lại phần payment.
    if (authorized && invoiceId) {
      checkPayment(invoiceId);
      setInvoiceId(0);
    }
  }, [authorized, invoiceId]);

  useEffect(() => {
    if (authorized) {
      getTotalView();
    }
  }, [authorized]);

  // useEffect(() => {
  //   if (!isMobile) {
  //     const hash = queryString.parse(location.hash, { parseNumbers: true });
  //     if (!hash.user_id) {
  //       if (jobSeekers?.items?.length > 0) {
  //         setSelectedUserId(jobSeekers.items[0].user_id);
  //       } else if (jobSeekers?.similars?.length > 0) {
  //         setSelectedUserId(jobSeekers.similars[0].user_id);
  //       }
  //     }
  //   }
  // }, [jobSeekers, isMobile]);

  useEffect(() => {
    if (authorized) {
      getJobServices();
    }
  }, [authorized]);

  useEffect(() => {
    if (isMobile) {
      setSelectedUserId(null);
    }
  }, [isMobile]);

  // const getJobSeekers = async (data, fetchWhenMount = false) => {
  //   const resp = await jobseekerServices.getJobSeekers(data);

  //   if (isUnmounted) return;

  //   if (resp.success) {
  //     setJobSeekers(resp.data);
  //   } else {
  //     toast.error(resp.error?.message);
  //   }
  //   setLoading(false);

  //   if (fetchWhenMount) {
  //     router.replace(
  //       {
  //         pathname: Resources.pages.candidates,
  //         hash: queryString.stringify(data)
  //       },
  //       null,
  //       { shallow: true }
  //     );
  //   } else {
  //     router.push(
  //       {
  //         pathname: Resources.pages.candidates,
  //         hash: queryString.stringify(data)
  //       },
  //       null,
  //       { shallow: true }
  //     );
  //   }
  // };

  const getJobServices = async () => {
    const resp = await jobServices.getJobServices();
    if (resp.success) {
      // TODO: Filter service có khuyến mãi ở client. Logic đổi phía service
      // cần điều chỉnh chỗ này.
      const minService = resp.data[0];
      if (minService) {
        setQuantity(minService.quantity_from);
      }
      setDisplayServices(resp.data.filter(s => s.discount > 0));
    }
  };

  const onViewMore = async () => {
    const offset = currentPage * Constant.pagination.limit;
    const newPage = currentPage + 1;
    setCurrentPage(newPage);

    const data = {
      ...params,
      offset: offset,
      limit: Constant.pagination.limit,
      page: newPage
    };

    const resp = await getApiResp(jobseekerServices.getJobSeekers, data);

    if (isUnmounted) return;

    if (resp?.items) {
      setJobSeekers({
        total: resp.total,
        items: [...jobSeekers.items, ...resp.items]
      });

      router.push(
        {
          pathname: Resources.pages.candidates,
          hash: queryString.stringify(data)
        },
        null,
        { shallow: true }
      );
    }
  };

  // const getJobseekersAtPage = async (pages, data) => {
  //   const items = [];
  //   let total = 0;
  //   const similars = [];

  //   for (const page of pages) {
  //     let resp = await jobseekerServices.getJobSeekers({
  //       ...data,
  //       offset: (page - 1) * Constant.pagination.limit,
  //       limit: Constant.pagination.limit
  //     });

  //     if (resp.success) {
  //       items.push(...resp.data.items);
  //       if (resp.data.similars) {
  //         similars.push(...resp.data.similars);
  //       }
  //       total = resp.data.total;
  //     }
  //   }

  //   if (isUnmounted) return;

  //   setLoading(false);

  //   router.push(
  //     {
  //       pathname: Resources.pages.candidates,
  //       hash: queryString.stringify(data)
  //     },
  //     null,
  //     { shallow: true }
  //   );

  //   const results = { total, items, similars };
  //   setJobSeekers(results);
  // };

  const getTotalView = async () => {
    const resp = await recruiterServices.getAvailableQuantity();
    if (resp.success) {
      setTotalView(resp.data.total);
    }
  };

  const getAccount = async () => {
    const resp = await userServices.getAccount();
    if (resp.success) {
      dispatch({
        type: userAction.SET_ACCOUNT,
        payload: { account: resp.data }
      });
    }
  };

  const onPaymentSuccess = () => {
    getTotalView();
    getAccount();
  };

  const checkPayment = async invoice_id => {
    const resp = await invoiceServices.getInvoice({ id: invoice_id });
    if (resp.success && resp.data.is_paid) {
      setOpenPaidInvoiceSuccess(true);
    }
  };

  const onBuyView = () => {
    if (authorized) {
      setOpenBuyView(true);
      setQuantity(defaultQuantity);
    } else {
      window.location.href = Resources.mbnPages.login(router.asPath);
    }
  };

  // const onBuyViewOption = item => {
  //   if (authorized) {
  //     setOpenBuyView(true);
  //     setQuantity(item.quantity_from);
  //   } else {
  //     window.location.href = Resources.mbnPages.login(router.asPath);
  //   }
  // };

  const filter = async data => {
    const { user_id, ...params } = data;
    let getParams = { ...params };

    if (typeof params.sort_types == 'number') {
      getParams = { ...params, sort_types: [params.sort_types] };
    }

    setParams(getParams);

    const { newObject } = convertArrayToStringFromObject(
      getParams,
      fieldCheckGetValues
    );

    delete newObject.sort_types;

    const filterValuesResp = await getApiResp(
      filterServices.getFilterCandidatesValues,
      { ...newObject }
    );

    setSelectedUserId(null);
    if (
      filterValuesResp &&
      filterValuesResp.key_query != currentFilterValues.key_query
    ) {
      setCurrentPage(1);
      const newUrl = getUrlWithFilters(filterValuesResp, params.sort_types);
      router.push(newUrl, undefined, {
        shallow: false,
        scroll: true
      });
    }
  };

  const onToggleOpenDetail = item => {
    if (item) {
      dataLayer.push({
        event: 'select_candidate',
        ...getCandidateGA(item, citiesConfig)
      });
    }

    const userId = item?.user_id;
    // link page detail
    if (isMobile && userId) {
      const pathname = Resources.pages.candidatesDetail(userId);

      router.push({ pathname }, null, { shallow: true });

      return;
    }

    setSelectedUserId(userId);

    if (!userId || userId !== selectedUserId) {
      const data = queryString.parse(location.hash, { parseNumbers: true });
      if (data.user_id) {
        delete data.user_id;
        router.push(
          { pathname: router.pathname, hash: queryString.stringify(data) },
          null,
          { shallow: true }
        );
      }
    }
  };

  const onPageChange = async page => {
    if (page > 0 && page !== currentPage) {
      const newUrl = getUrlWithPageChange(
        currentFilterValues,
        page,
        params.sort_types
      );
      router.push(newUrl, undefined, { scroll: false });
      scrollToTopSmoothly(500);
    }
  };

  const getUrlWithFilters = (filterValuesData, sortTypes) => {
    let url = `${filterValuesData.url}`;
    const sortValue = { sort_types: sortTypes };

    if (filterValuesData?.sub_url) {
      return (
        `${url}${filterValuesData?.sub_url}` +
        `&${queryString.stringify(sortValue)}`
      );
    } else {
      return url + `?${queryString.stringify(sortValue)}`;
    }
  };

  const getUrlWithPageChange = (filterValuesData, page, sortTypes) => {
    const sortValue = { sort_types: sortTypes };
    let url = `${filterValuesData.url}`;

    if (filterValuesData?.sub_url) {
      return (
        `${url}${filterValuesData?.sub_url}` +
        `&${queryString.stringify(sortValue)}` +
        `&page=${page}`
      );
    } else {
      return url + `?${queryString.stringify(sortValue)}` + `&page=${page}`;
    }
  };

  return (
    <>
      <Meta {...seoData} />

      <SlickStyle />

      <CandidatesContentWrapper>
        <TopWrapper>
          {seoData ? (
            <ContentSEO>
              <Breadcrumb
                data={currentFilterValues.breadcrumbs}
                layoutStyle={Constant.layout.style.common}
              />
              <ListingTitle>
                <h1>{seoData?.title || ''}</h1>
              </ListingTitle>
            </ContentSEO>
          ) : (
            <SplitLine heightMobile={16} heightDesktop={24} />
          )}

          <CandidatesFilter
            jobFilterConfig={jobFilterConfig}
            jobConfig={jobConfig}
            setParams={filter}
            params={params}
            citiesConfig={citiesConfig}
            filterConfig={filterConfig}
          />
        </TopWrapper>

        <CandidatesContent>
          <ListingContent>
            <ListingMain>
              <CandidateListing
                items={jobSeekers?.items}
                total={jobSeekers?.total}
                citiesConfig={citiesConfig}
                jobFilterConfig={jobFilterConfig}
                jobConfig={jobConfig}
                onViewMore={onViewMore}
                authorized={authorized}
                onBuyView={onBuyView}
                totalView={totalView}
                openPaidInvoiceSuccess={openPaidInvoiceSuccess}
                setOpenPaidInvoiceSuccess={setOpenPaidInvoiceSuccess}
                similar={jobSeekers?.similars}
                openBuyView={openBuyView}
                setOpenBuyView={setOpenBuyView}
                selectedUserId={selectedUserId}
                onToggleOpenDetail={onToggleOpenDetail}
                onPaymentSuccess={onPaymentSuccess}
                quantity={quantity}
                setQuantity={setQuantity}
                params={params}
                // loading={loading}
              />
            </ListingMain>
          </ListingContent>
          {jobSeekers?.items?.length > 0 && (
            <ListingPagination
              totalPage={Math.ceil(
                jobSeekers?.total / Constant.pagination.limit
              )}
              activePage={currentPage}
              onPageChange={onPageChange}
              wrapperClassName="pagination-wrapper"
            />
          )}
        </CandidatesContent>
      </CandidatesContentWrapper>
      <SplitLine heightMobile={16} heightDesktop={24} />
      <SEO data={seoData} />
    </>
  );
};

export default CandidatesListing;
