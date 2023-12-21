import React, { useEffect, useState } from 'react';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import CandidatesFilter from './filter/candidates-filter';
import { Breadcrumb, Container, SplitLine } from '../common';
import { Constant, Resources } from '@/resources';
import {
  getApiResp,
  invoiceServices,
  jobseekerServices,
  recruiterServices
} from '@/services';
import CandidateListing from './listing';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import {
  CandidatesContent,
  CandidatesContentHeader,
  CandidatesContentWrapper,
  CandidatesWrapper,
  ListingContent,
  ListingMain,
  SidebarCommon
} from './style';
import { getCandidateGA } from '@/utils/ga';
import Sidebar from '../common/sidebar';
import { userAction } from '@/context/actions/user-action';
import HeaderEmployer from '../common/header-employer';

const defaultValue = {
  changed_at: 0,
  education: 0,
  experience: 0,
  gender: 0,
  is_ready: 0,
  is_satisfied: 0,
  job_contract_type: 0,
  job_types: 0,
  city_id: 0,
  district_id: 0,
  offset: 0,
  limit: 20
};

const CandidatesListing = props => {
  const router = useRouter();
  const {
    state: {
      user: { authorized, self },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const { jobFilterConfig, citiesConfig, filterConfig, jobConfig, menuConfig } =
    props;

  //** Nên setParams trong onSubmit ở những component được truyền setParams để tránh lỗi ngoài ý muốn */
  const [params, setParams] = useState(defaultValue);
  //---------//
  const [jobSeekers, setJobSeekers] = useState();
  const [offset, setOffset] = useState(Constant.pagination.limit);
  const [openPaidInvoiceSuccess, setOpenPaidInvoiceSuccess] = useState(false);
  const [totalView, setTotalView] = useState(0);
  const [openBuyView, setOpenBuyView] = useState(false);
  const [invoiceId, setInvoiceId] = useState(0);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Listing',
      page_platform: 'Web',
      page_category: 'Candidates'
    });

    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  useEffect(() => {
    if (location.hash) {
      const data = queryString.parse(location.hash, { parseNumbers: true });
      if (data.invoice_id) {
        setInvoiceId(data.invoice_id);
        delete data.invoice_id;
      }
      if (data.user_id) {
        setSelectedUserId(data.user_id);
      }
      setParams(data);
      getJobSeekers(data);
    } else {
      getJobSeekers(params);
    }
  }, []);

  useEffect(() => {
    // Đã đăng nhập và có mã hóa đơn thì cần check thanh toán và set invoice = 0 để k
    // check lại phần payment.
    if (authorized && invoiceId) {
      checkPayment(invoiceId);
      setInvoiceId(0);
    }
  }, [authorized, invoiceId]);

  const getJobSeekers = async data => {
    const resp = await jobseekerServices.getJobSeekers(data);
    if (resp.success) {
      setJobSeekers(resp.data);
    }

    router.push(
      {
        pathname: Resources.pages.candidates,
        hash: queryString.stringify(data)
      },
      null,
      { shallow: true }
    );
  };

  const onViewMore = async () => {
    const data = {
      ...params,
      offset: offset,
      limit: Constant.pagination.limit
    };
    const resp = await getApiResp(jobseekerServices.getJobSeekers, data);
    if (resp?.items) {
      setOffset(offset + Constant.pagination.limit);
      setJobSeekers({
        total: resp.total,
        items: [...jobSeekers.items, ...resp.items]
      });
    }
  };

  const getTotalView = async () => {
    const resp = await recruiterServices.getAvailableQuantity();
    if (resp.success) {
      setTotalView(resp.data.total);
    }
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
    } else {
      router.push(Resources.mbnPages.login(router.asPath));
    }
  };

  const filter = data => {
    const { user_id, ...params } = data;
    setParams(params);
    getJobSeekers(params);
    setSelectedUserId(null);
  };

  const onToggleOpenDetail = item => {
    if (item) {
      dataLayer.push({
        event: 'select_candidate',
        ...getCandidateGA(item, citiesConfig)
      });
    }

    const userId = item?.user_id;
    setSelectedUserId(userId);

    const data = queryString.parse(location.hash, { parseNumbers: true });
    if (userId) {
      data.user_id = userId;
    } else {
      delete data.user_id;
    }
    router.push(
      { pathname: router.pathname, hash: queryString.stringify(data) },
      null,
      { shallow: true }
    );
  };

  return (
    <>
      <Meta title="Hồ sơ ứng viên" />

      <SlickStyle />

      <CandidatesWrapper>
        <SidebarCommon>
          <Sidebar
            data={self}
            menuConfig={menuConfig}
            authorized={authorized}
            displayPC={true}
            displayMobile={false}
          />
        </SidebarCommon>

        <CandidatesContentWrapper>
          <CandidatesContentHeader>
            <HeaderEmployer />
          </CandidatesContentHeader>

          <CandidatesContent>
            <CandidatesFilter
              jobConfig={jobFilterConfig}
              setParams={filter}
              params={params}
              citiesConfig={citiesConfig}
              filterConfig={filterConfig}
            />

            {/* {isMobile && (
              <Breadcrumb
                data={[
                  { url: '/', name: 'Trang chủ' },
                  { url: Resources.pages.candidates, name: 'Hồ sơ ứng viên' }
                ]}
                layoutStyle={Constant.layout.style.common}
              />
            )} */}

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
                  getTotalView={getTotalView}
                  onBuyView={onBuyView}
                  totalView={totalView}
                  openPaidInvoiceSuccess={openPaidInvoiceSuccess}
                  setOpenPaidInvoiceSuccess={setOpenPaidInvoiceSuccess}
                  similar={jobSeekers?.similars}
                  openBuyView={openBuyView}
                  setOpenBuyView={setOpenBuyView}
                  selectedUserId={selectedUserId}
                  onToggleOpenDetail={onToggleOpenDetail}
                />
              </ListingMain>
            </ListingContent>
          </CandidatesContent>
        </CandidatesContentWrapper>
      </CandidatesWrapper>
    </>
  );
};

export default CandidatesListing;
