import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  SimilarTitle,
  StyledCandidateListing
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import { numberWithDots } from '@/utils/common';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { PaidInvoiceSuccessModal } from '@/components/view-candidate-payment/paid-invoice-success';
import CandidateSimilar from '../similar';
import { loadFavoriteCandidates } from '@/utils/favorites';
import ModalDetail from '../modal-detail';
import { useAppContext } from '@/context';
import SidebarDetail from '../sidebar-detail';
import CandidateNote from '../note';
import CandidatesSkeleton from '../skeleton';
import { CardSizeDetail } from './card-size-detail';
import { useEffect } from 'react';
import useWindowSize from '@/hooks/use-window-size';
import ResumeForm from '@/components/common/resume-form';

const CREATE_JOBSEEKER_FORM = 'form-create-jobseeker';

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

  const isOpenDetail = selectedUserId > 0;
  let listCurrent = items;

  const onCloseDetail = () => {
    onToggleOpenDetail(null);
  };

  const nextTotal = total - items?.length;
  const isEmpty = !items || items.length === 0;

  // if (loading) {
  //   return (
  //     <CandidateListingWrapper show={true}>
  //       <CandidatesSkeleton />
  //     </CandidateListingWrapper>
  //   );
  // }

  const isFormCreateJobseeker = true;

  if (isFormCreateJobseeker && items.length > 0) {
    const itemForm = { code: CREATE_JOBSEEKER_FORM };
    let indexInsert = 3;

    const listTemp =
      items.length <= indexInsert
        ? [...items, itemForm]
        : [
            ...items.slice(0, indexInsert),
            itemForm,
            ...items.slice(indexInsert)
          ];

    listCurrent = listTemp;
  }

  return (
    <div>
      {isEmpty && <CandidateNote status="empty" />}

      {isEmpty && similar?.length > 0 && (
        <SimilarTitle>
          Gợi ý ứng viên có cùng ngành nghề tại{' '}
          {citiesConfig[params.city_id].name}
        </SimilarTitle>
      )}

      <CandidateListingWrapper show={!isEmpty || similar?.length > 0}>
        <StyledCandidateListing>
          <CandidateListWrapper isOpenDetail={isOpenDetail}>
            {!isEmpty && (
              <>
                <CandidateList>
                  {listCurrent?.map(item => {
                    if (item?.code == CREATE_JOBSEEKER_FORM) {
                      return (
                        <ResumeForm
                          isListing={true}
                          isOpenDetail={isOpenDetail}
                        />
                      );
                    }
                    if (isOpenDetail) {
                      return (
                        <CardSizeDetail
                          key={item.user_id}
                          item={item}
                          citiesConfig={citiesConfig}
                          jobConfig={jobFilterConfig}
                          openDetail={onToggleOpenDetail}
                          selected={item.user_id === selectedUserId}
                          isMobile={isMobile}
                        />
                      );
                    }
                    return (
                      <CandidateItem
                        key={item.user_id}
                        item={item}
                        citiesConfig={citiesConfig}
                        jobConfig={jobFilterConfig}
                        openDetail={onToggleOpenDetail}
                        selected={item.user_id === selectedUserId}
                        isMobile={isMobile}
                      />
                    );
                  })}
                </CandidateList>
                {/* 
                {nextTotal > 0 && (
                  <ViewMoreButton onClick={onViewMore}>
                    {`Xem thêm ${numberWithDots(nextTotal)} hồ sơ`}
                    <img src="/icons/arrow-right-green.svg" alt="" />
                  </ViewMoreButton>
                )} */}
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

      {/* {isMobile && isOpenDetail && (
        <ModalDetail
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
          authorized={authorized}
          onClose={onCloseDetail}
          totalView={totalView}
          user_id={selectedUserId}
          onReload={onPaymentSuccess}
        />
      )} */}
    </div>
  );
};

export default CandidateListing;
