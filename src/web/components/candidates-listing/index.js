import { useEffect, useMemo, useState } from 'react';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import CandidatesFilter from './filter/candidates-filter';
import { Constant, Resources } from '@/resources';
import {
  filterServices,
  getApiResp,
  invoiceServices,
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
  convertArrayOneElementToNumber,
  convertArrayToStringFromObject,
  scrollToTopSmoothly
} from '@/utils/common';
import { Breadcrumb, SplitLine } from '../common';
import SEO from '../common/seo';
import ListingPagination from '../listing/pagination';
import { defaultValueCandidate } from './data';
import {
  friendlyCandidateUrl,
  updateQueryStringCandidate
} from '@/utils/candidate';

const defaultQuantity = 5;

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
    citiesConfig,
    jobConfig,
    filterConfig,
    seo,
    filterValues,
    jobSeekerList
  } = props;

  const { asPath } = router;

  const paramsInit = useMemo(
    () => ({
      ...defaultValueCandidate,
      ...convertArrayOneElementToNumber(filterValues?.candidate_filters)
    }),
    [filterValues]
  );

  // query key
  const [currentId, setCurrentId] = useState(props?.id);

  //** Nên setParams trong onSubmit ở những component được truyền setParams để tránh lỗi ngoài ý muốn */
  const [params, setParams] = useState(paramsInit);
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
  const [quantity, setQuantity] = useState(1);

  const [seoData, setSeoData] = useState(seo || null);
  const [currentFilterValues, setCurrentFilterValues] = useState(
    filterValues || {
      url: '',
      query: '',
      candidate_filters: {},
      breadcrumbs: [],
      key_query: ''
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
    if (props.id === currentId) {
      return;
    }

    setCurrentId(props.id);
    setJobSeekers(props.jobSeekerList);
    setSeoData(props.seo);
    setCurrentFilterValues(props.filterValues);
    setParams({ ...paramsInit });
  }, [props.id]);

  useEffect(() => {
    const page = Math.max(1, +query.page || 1);
    if (page != currentPage) {
      setCurrentPage(page);
    }

    setJobSeekers(jobSeekerList);

    if (props?.isServer) {
      props?.setCache?.(asPath, props);
    }
  }, [router]);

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

  useEffect(() => {
    if (isMobile) {
      setSelectedUserId(null);
    }
  }, [isMobile]);

  // sort_types không có trong filter config
  useEffect(() => {
    const sortTypeValues = Array.isArray(query?.sort_types)
      ? [...query?.sort_types].map(Number)
      : [Number(query?.sort_types)];

    setParams(prevState => ({
      ...prevState,
      sort_types: query?.sort_types
        ? sortTypeValues
        : defaultValueCandidate.sort_types
    }));
  }, [query.sort_types]);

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

  const filter = async data => {
    const { user_id, ...params } = data;
    let getParams = { ...params };

    if (typeof params.sort_types == 'number') {
      getParams = { ...params, sort_types: [params.sort_types] };
    }

    setParams(getParams);

    const newObject = convertArrayToStringFromObject(getParams);

    delete newObject.sort_types;

    const filterValuesResp = await getApiResp(
      filterServices.getFilterCandidatesValues,
      { ...newObject }
    );

    setSelectedUserId(null);

    if (filterValuesResp) {
      setCurrentPage(1);
      const newUrl = getUrlWithFilters(filterValuesResp, params.sort_types);
      const { filterValues, ...otherProps } = props;
      props?.onFilterChanged?.({ ...otherProps }, { ...filterValuesResp });
      setCurrentFilterValues({ ...filterValuesResp });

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
      const pathname = friendlyCandidateUrl(item.full_name, item.user_id);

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
      setSelectedUserId(null);
      router.push(newUrl, undefined, { scroll: false });
      scrollToTopSmoothly(500);
    }
  };

  const getUrlWithFilters = (filterValuesData, sortTypes) => {
    let url = `${filterValuesData.url}`;
    const sortValue = { sort_types: sortTypes };

    if (filterValuesData?.sub_url) {
      const reNewQuery = updateQueryStringCandidate(filterValuesData.sub_url);
      return `${url}${reNewQuery}` + `&${queryString.stringify(sortValue)}`;
    } else {
      return url + `?${queryString.stringify(sortValue)}`;
    }
  };

  const getUrlWithPageChange = (filterValuesData, page, sortTypes) => {
    const sortValue = { sort_types: sortTypes };
    let url = `${filterValuesData.url}`;

    if (filterValuesData?.sub_url) {
      const reNewQuery = updateQueryStringCandidate(filterValuesData.sub_url);
      return (
        `${url}${reNewQuery}` +
        `&${queryString.stringify(sortValue)}` +
        `&page=${page}`
      );
    } else {
      return url + `?${queryString.stringify(sortValue)}` + `&page=${page}`;
    }
  };

  const linkToPageDetail = item => {
    window.open(friendlyCandidateUrl(item.full_name, item.user_id));
  };

  return (
    <>
      <Meta {...seoData} onlyTitle={true} />

      <SlickStyle />

      <CandidatesContentWrapper>
        <TopWrapper>
          <ContentSEO>
            <Breadcrumb
              data={currentFilterValues.breadcrumbs}
              layoutStyle={Constant.layout.style.common}
            />
            <ListingTitle>
              <h1>{seoData?.title || ''}</h1>
            </ListingTitle>
          </ContentSEO>

          <CandidatesFilter
            jobFilterConfig={jobConfig}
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
                citiesConfig={citiesConfig}
                jobFilterConfig={jobConfig}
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
                linkToPageDetail={linkToPageDetail}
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
