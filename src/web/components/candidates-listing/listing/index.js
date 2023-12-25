import React, { useEffect, useState } from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  CandidateTotalView,
  ListingCandidateImage,
  SimilarTitle,
  StyledCandidateListing
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import { numberWithDots } from '@/utils/common';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { PaidInvoiceSuccessModal } from '@/components/view-candidate-payment/paid-invoice-success';
import CandidateSimilar from '../similar';
import ClassifiedNote from '@/components/listing/note';
import { loadFavoriteCandidates } from '@/utils/favorites';
import ModalDetail from '../modal-detail';
import { useAppContext } from '@/context';
import SidebarDetail from '../sidebar-detail';

const CandidateListing = ({
  authorized,
  items = [],
  total,
  citiesConfig,
  jobFilterConfig,
  jobConfig,
  onViewMore,
  getTotalView,
  onBuyView,
  totalView,
  openPaidInvoiceSuccess,
  setOpenPaidInvoiceSuccess,
  similar = [],
  openBuyView,
  setOpenBuyView,
  selectedUserId,
  onToggleOpenDetail,
  bgColor
}) => {
  loadFavoriteCandidates();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [isOpenDetail, setIsOpenDetail] = useState(false);

  useEffect(() => {
    if (authorized) {
      getTotalView();
    }
  }, [authorized]);

  useEffect(() => {
    const open = selectedUserId > 0;
    setIsOpenDetail(open);
  }, [selectedUserId]);

  const onCloseDetail = () => {
    onToggleOpenDetail(null);
  };

  const nextTotal = total - items?.length;
  const isEmpty = items !== null && items.length === 0;

  return (
    <div>
      {isEmpty && <ClassifiedNote status="empty" />}

      <CandidateListingWrapper show={!isEmpty || similar?.length > 0}>
        {isEmpty && similar?.length > 0 && (
          <SimilarTitle>Hồ sơ tương tự</SimilarTitle>
        )}

        <StyledCandidateListing>
          <CandidateListWrapper>
            {!isEmpty && (
              <>
                <CandidateList>
                  {isMobile && (
                    <CandidateTotalView
                      onBuyView={onBuyView}
                      totalView={totalView}
                    />
                  )}

                  {items?.map(item => (
                    <CandidateItem
                      key={item.user_id}
                      item={item}
                      citiesConfig={citiesConfig}
                      jobTypes={jobFilterConfig?.job_types}
                      openDetail={onToggleOpenDetail}
                      selected={item.user_id === selectedUserId}
                    />
                  ))}
                </CandidateList>

                {nextTotal > 0 && (
                  <ViewMoreButton onClick={onViewMore}>
                    {`Xem thêm ${numberWithDots(nextTotal)} hồ sơ`}
                    <img src="/icons/arrow-right-green.svg" />
                  </ViewMoreButton>
                )}
              </>
            )}

            <CandidateSimilar
              similar={similar}
              citiesConfig={citiesConfig}
              jobConfig={jobFilterConfig}
              onBuyView={onBuyView}
              authorized={authorized}
              openDetail={onToggleOpenDetail}
              selectedUserId={selectedUserId}
              isListingEmpty={isEmpty}
            />
          </CandidateListWrapper>

          {!isMobile && isOpenDetail && (
            <SidebarDetail
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
              authorized={authorized}
              totalView={totalView}
              user_id={selectedUserId}
              onReload={getTotalView}
              bgColor={bgColor}
            />
          )}

          {!isMobile && !isOpenDetail && !isEmpty && (
            <ListingCandidateImage>
              <img src="/images/listing-candidates.png" />
            </ListingCandidateImage>
          )}
        </StyledCandidateListing>
      </CandidateListingWrapper>

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại danh sách"
          successCallback={getTotalView}
          totalView={totalView}
        />
      )}

      {openPaidInvoiceSuccess && (
        <PaidInvoiceSuccessModal
          onClose={() => setOpenPaidInvoiceSuccess(false)}
          isMobile={isMobile}
        />
      )}

      {isMobile && isOpenDetail && (
        <ModalDetail
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
          authorized={authorized}
          onClose={onCloseDetail}
          totalView={totalView}
          user_id={selectedUserId}
          onReload={getTotalView}
          bgColor={bgColor}
        />
      )}
    </div>
  );
};

export default CandidateListing;
