import React, { useEffect, useState } from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  TitleCandidate,
  TotalView
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import { numberWithDots } from '@/utils/common';
import queryString from 'query-string';
import { invoiceServices, recruiterServices } from '@/services';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { PaidInvoiceSuccessModal } from '@/components/view-candidate-payment/paid-invoice-success';
import { useRouter } from 'next/router';

const CandidateListing = ({
  authorized,
  items,
  total,
  citiesConfig,
  jobConfig,
  onViewMore,
  title
}) => {
  const router = useRouter();

  const [totalView, setTotalView] = useState(0);
  const [openBuyView, setOpenBuyView] = useState(false);
  const [openPaidInvoiceSuccess, setOpenPaidInvoiceSuccess] = useState(false);

  useEffect(() => {
    if (authorized) {
      getTotalView();
    }
  }, [authorized]);

  useEffect(() => {
    const hash = queryString.parse(location.hash, { parseNumbers: true });
    if (authorized && hash?.invoice_id) {
      checkPayment(hash.invoice_id);
    }
  }, [authorized]);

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

  const nextTotal = total - items?.length;
  return (
    <>
      <CandidateListingWrapper>
        <CandidateListWrapper>
          <TotalView>
            <img src="/icons/view-icon.svg" height={20} width={20} />
            {totalView > 0 ? (
              <div className="available">
                Bạn còn <span>{totalView} lượt </span>xem hồ sơ
              </div>
            ) : (
              <div className="need-buy">
                <span className="title">Hết lượt xem hồ sơ</span>
                {' - '}
                <span className="buy-view" onClick={onBuyView}>
                  Mua ngay
                </span>
              </div>
            )}
          </TotalView>
          {title && <TitleCandidate>{title}</TitleCandidate>}

          <CandidateList>
            {items?.map(item => (
              <CandidateItem
                key={item.user_id}
                item={item}
                citiesConfig={citiesConfig}
                jobTypes={jobConfig?.job_types}
              />
            ))}
          </CandidateList>
        </CandidateListWrapper>

        {nextTotal > 0 && (
          <ViewMoreButton onClick={onViewMore}>
            {`Xem thêm ${numberWithDots(nextTotal)} hồ sơ`}
            <img src="/icons/arrow-right-green.svg" />
          </ViewMoreButton>
        )}
      </CandidateListingWrapper>

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại danh sách"
          successCallback={getTotalView}
        />
      )}

      {openPaidInvoiceSuccess && (
        <PaidInvoiceSuccessModal
          onClose={() => setOpenPaidInvoiceSuccess(false)}
        />
      )}
    </>
  );
};

export default CandidateListing;
