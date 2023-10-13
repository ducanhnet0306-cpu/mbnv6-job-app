import React, { useEffect } from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  CandidateTotalView
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import { numberWithDots } from '@/utils/common';
import queryString from 'query-string';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { PaidInvoiceSuccessModal } from '@/components/view-candidate-payment/paid-invoice-success';
import { useRouter } from 'next/router';
import CandidateSimilar from '../similar';
import ClassifiedNote from '@/components/listing/note';

const CandidateListing = ({
  authorized,
  items,
  total,
  citiesConfig,
  jobConfig,
  onViewMore,
  getTotalView,
  checkPayment,
  onBuyView,
  totalView,
  openPaidInvoiceSuccess,
  setOpenPaidInvoiceSuccess,
  similar = [],
  isEmpty,
  openBuyView,
  setOpenBuyView
}) => {
  const router = useRouter();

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

  const nextTotal = total - items?.length;
  return (
    <>
      <>
        {isEmpty ? (
          <ClassifiedNote status="empty" />
        ) : (
          <CandidateListingWrapper isEmpty={similar.length == 0}>
            {authorized && (
              <CandidateTotalView onBuyView={onBuyView} totalView={totalView} />
            )}

            <CandidateListWrapper>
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
        )}
      </>

      <CandidateSimilar
        similar={similar}
        citiesConfig={citiesConfig}
        jobConfig={jobConfig}
        totalView={0}
        title="Hồ sơ tương tự"
        isEmpty={isEmpty}
        onBuyView={onBuyView}
        authorized={authorized}
      />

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
