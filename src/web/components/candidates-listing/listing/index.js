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
import CandidatesSkeleton from '../skeleton';

const CandidateListing = ({
  authorized,
  items = [],
  total,
  citiesConfig,
  jobFilterConfig,
  jobConfig,
  onViewMore,
  onBuyView,
  totalView,
  openPaidInvoiceSuccess,
  setOpenPaidInvoiceSuccess,
  similar = [],
  openBuyView,
  setOpenBuyView,
  selectedUserId,
  onToggleOpenDetail,
  onPaymentSuccess,
  quantity,
  setQuantity,
  params,
  loading
}) => {
  loadFavoriteCandidates();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [isOpenDetail, setIsOpenDetail] = useState(false);

  useEffect(() => {
    const open = selectedUserId > 0;
    setIsOpenDetail(open);
  }, [selectedUserId]);

  const onCloseDetail = () => {
    onToggleOpenDetail(null);
  };

  const nextTotal = total - items?.length;
  const isEmpty = items !== null && items.length === 0;

  if (loading) {
    return (
      <CandidateListingWrapper show={true}>
        <CandidatesSkeleton />
      </CandidateListingWrapper>
    );
  }

  return (
    <div>
      {isEmpty && !loading && <ClassifiedNote status="empty" />}

      {isEmpty && !loading && similar?.length > 0 && (
        <SimilarTitle>
          Gợi ý ứng viên có cùng ngành nghề tại{' '}
          {citiesConfig[params.city_id].name}
        </SimilarTitle>
      )}

      <CandidateListingWrapper show={!isEmpty || similar?.length > 0}>
        <StyledCandidateListing>
          <CandidateListWrapper>
            {!isEmpty && !loading && (
              <>
                <CandidateList>
                  {items?.map(item => (
                    <CandidateItem
                      key={item.user_id}
                      item={item}
                      citiesConfig={citiesConfig}
                      jobConfig={jobFilterConfig}
                      openDetail={onToggleOpenDetail}
                      selected={item.user_id === selectedUserId}
                      isMobile={isMobile}
                    />
                  ))}
                </CandidateList>

                {nextTotal > 0 && (
                  <ViewMoreButton onClick={onViewMore}>
                    {`Xem thêm ${numberWithDots(nextTotal)} hồ sơ`}
                    <img src="/icons/arrow-right-green.svg" alt="" />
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
              onReload={onPaymentSuccess}
              isMobile={isMobile}
            />
          )}

          {!isMobile && !isOpenDetail && !isEmpty && (
            <ListingCandidateImage>
              <img src="/images/listing-candidates.png" alt="" />
            </ListingCandidateImage>
          )}
        </StyledCandidateListing>
      </CandidateListingWrapper>

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại danh sách"
          successCallback={onPaymentSuccess}
          totalView={totalView}
          quantity={quantity}
          setQuantity={setQuantity}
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
          onReload={onPaymentSuccess}
        />
      )}
    </div>
  );
};

export default CandidateListing;
