import React, { useEffect, useState } from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  CandidateTotalView,
  ListingTitleWrapper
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
  items,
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
  isEmpty,
  openBuyView,
  setOpenBuyView,
  selectedUser,
  setSelectedUser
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
    if (selectedUser) {
      setIsOpenDetail(true);
    } else {
      setIsOpenDetail(false);
    }
  }, [selectedUser]);

  const nextTotal = total - items?.length;

  return (
    <div>
      <ListingTitleWrapper>
        <h2>Danh sách ứng viên</h2>
        <CandidateTotalView onBuyView={onBuyView} totalView={totalView} />
      </ListingTitleWrapper>

      <CandidateListingWrapper isEmpty={similar.length == 0}>
        <CandidateListWrapper>
          {isEmpty ? (
            <ClassifiedNote status="empty" />
          ) : (
            <>
              <CandidateList>
                {items?.map(item => (
                  <CandidateItem
                    key={item.user_id}
                    item={item}
                    citiesConfig={citiesConfig}
                    jobTypes={jobFilterConfig?.job_types}
                    openDetail={setSelectedUser}
                    selected={item.user_id === selectedUser?.user_id}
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
            totalView={0}
            title="Hồ sơ tương tự"
            isEmpty={isEmpty}
            onBuyView={onBuyView}
            authorized={authorized}
            openDetail={setSelectedUser}
            selectedUserId={selectedUser?.user_id}
          />
        </CandidateListWrapper>

        {!isMobile && isOpenDetail && (
          <SidebarDetail
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
            authorized={authorized}
            onClose={() => setIsOpenDetail(false)}
            totalView={totalView}
            user_id={selectedUser?.user_id}
            onReload={() => getTotalView()}
          />
        )}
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
        />
      )}

      {isMobile && isOpenDetail && (
        <ModalDetail
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
          authorized={authorized}
          onClose={() => setIsOpenDetail(false)}
          totalView={totalView}
          user_id={selectedUser?.user_id}
          onReload={() => getTotalView()}
        />
      )}
    </div>
  );
};

export default CandidateListing;
