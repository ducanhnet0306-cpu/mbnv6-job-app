import React, { useEffect, useState } from 'react';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import CandidatesFilter from './filter/candidates-filter';
import { Breadcrumb, Container } from '../common';
import { Constant } from '@/resources';
import {
  ListingContent,
  ListingMain,
  ListingTitleWrapper
} from '../listing/style';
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
      user: { authorized }
    }
  } = useAppContext();

  const { jobConfig, citiesConfig, filterConfig } = props;

  //** Nên setParams trong onSubmit ở những component được truyền setParams để tránh lỗi ngoài ý muốn */
  const [params, setParams] = useState(defaultValue);
  //---------//
  const [jobSeekers, setJobSeekers] = useState();
  const [isEmpty, setIsEmpty] = useState(false);
  const [offset, setOffset] = useState(Constant.pagination.limit);
  const [isActiveFilter, setIsActiveFilter] = useState(false);
  const [openPaidInvoiceSuccess, setOpenPaidInvoiceSuccess] = useState(false);
  const [totalView, setTotalView] = useState(0);
  const [openBuyView, setOpenBuyView] = useState(false);

  useEffect(() => {
    getJobSeekers();
  }, [params]);

  useEffect(() => {
    const temp = { ...params };
    const tempValue = { ...defaultValue };

    delete temp.city_id;
    delete temp.district_id;
    delete tempValue.city_id;
    delete tempValue.district_id;

    if (JSON.stringify(temp) !== JSON.stringify(tempValue)) {
      setIsActiveFilter(true);
    } else {
      setIsActiveFilter(false);
    }
  }, [params]);

  useEffect(() => {
    if (jobSeekers?.items.length == 0) {
      setIsEmpty(true);
    } else {
      setIsEmpty(false);
    }
  }, [jobSeekers?.items]);

  const getJobSeekers = async () => {
    const resp = await jobseekerServices.getJobSeekers(params);
    if (resp.success) {
      setJobSeekers(resp.data);
    }

    localStorage.setItem('candidate-listing', queryString.stringify(params));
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

  const onRemovePaidInvoiceSuccess = () => {
    const hash = queryString.parse(location.hash, { parseNumbers: true });
    delete hash.invoice_id;
    router.replace(location.pathname, null, { shallow: true });
  };

  const checkPayment = async invoice_id => {
    const resp = await invoiceServices.getInvoice({ id: invoice_id });
    if (resp.success && resp.data.is_paid) {
      setOpenPaidInvoiceSuccess(true);
    }

    onRemovePaidInvoiceSuccess();
  };

  const onBuyView = () => {
    setOpenBuyView(true);
  };

  return (
    <>
      <Meta />

      <SlickStyle />

      <CandidatesFilter
        jobConfig={jobConfig}
        setParams={setParams}
        params={params}
        citiesConfig={citiesConfig}
        filterConfig={filterConfig}
        isActiveFilter={isActiveFilter}
      />

      <Container>
        <Breadcrumb
          data={[
            { url: '/', name: 'Trang chủ' },
            { url: '/candidates', name: 'Hồ sơ ứng viên' }
          ]}
          layoutStyle={Constant.layout.style.common}
        />

        <ListingTitleWrapper>
          <h2>Danh sách ứng viên</h2>
        </ListingTitleWrapper>

        <ListingContent>
          <ListingMain>
            <CandidateListing
              items={jobSeekers?.items}
              total={jobSeekers?.total}
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
              onViewMore={onViewMore}
              authorized={authorized}
              getTotalView={getTotalView}
              checkPayment={checkPayment}
              onBuyView={onBuyView}
              totalView={totalView}
              openPaidInvoiceSuccess={openPaidInvoiceSuccess}
              setOpenPaidInvoiceSuccess={setOpenPaidInvoiceSuccess}
              similar={jobSeekers?.similars}
              isEmpty={isEmpty}
              openBuyView={openBuyView}
              setOpenBuyView={setOpenBuyView}
            />
          </ListingMain>
        </ListingContent>
      </Container>
    </>
  );
};

export default CandidatesListing;
