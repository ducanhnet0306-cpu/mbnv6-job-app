import React, { useEffect, useState } from 'react';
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
import Modal from '@/components/common/modal';
import { jobseekerServices } from '@/services';
import ModalDetail from '../modal-detail';
import { loadFavoriteCandidates } from '@/utils/favorites';

const CandidateListing = ({
  authorized,
  items,
  total,
  citiesConfig,
  jobFilterConfig,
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
  loadFavoriteCandidates();

  const router = useRouter();

  const [candidateId, setCandidateId] = useState();
  const [detail, setDetail] = useState({});
  const [isOpenDetail, setIsOpenDetail] = useState(false);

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

  useEffect(() => {
    if (authorized) {
      if (candidateId) getDetail(candidateId);
    }
  }, [authorized, candidateId]);

  const openDetail = item => {
    setCandidateId(item.user_id);
    setIsOpenDetail(true);
  };

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id: id });
    if (resp.success) {
      setDetail(resp.data);
    }
  };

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
                    jobTypes={jobFilterConfig?.job_types}
                    openDetail={openDetail}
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
        jobConfig={jobFilterConfig}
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

      <Modal
        isActive={isOpenDetail}
        setActive={() => setIsOpenDetail(false)}
        mobileFull={true}
        cssBody={`
            max-width: 522px;
          `}
        renderContent={() => (
          <ModalDetail
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
            authorized={authorized}
            detail={detail}
            onClose={() => setIsOpenDetail(false)}
            totalView={totalView}
            onReload={() => {
              getDetail(candidateId);
              getTotalView();
            }}
          />
        )}
      />
    </>
  );
};

export default CandidateListing;
