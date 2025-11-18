import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  SimilarTitle,
  StyledCandidateListing
} from './style';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { PaidInvoiceSuccessModal } from '@/components/view-candidate-payment/paid-invoice-success';
import CandidateSimilar from '../similar';
import { loadFavoriteCandidates } from '@/utils/favorites';
import { useAppContext } from '@/context';
import SidebarDetail from '../sidebar-detail';
import CandidateNote from '../note';
import { CardSizeDetail } from './card-size-detail';
import ResumeForm from '@/components/common/resume-form';

const CREATE_JOBSEEKER_FORM = 'form-create-jobseeker';

const CandidateListing = ({
  authorized,
  items = [],
  citiesConfig,
  jobFilterConfig,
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
  linkToPageDetail,
  setOpenLogin,
  setReturnUrl,
  setOpenUpdateInfo,
  hasNoInfo
}) => {
  loadFavoriteCandidates();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const isOpenDetail = selectedUserId > 0;
  let listCurrent = items;

  const isEmpty = !items || items.length === 0;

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
          {citiesConfig[params.city_id]?.name}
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
                          key={CREATE_JOBSEEKER_FORM}
                          isListing={true}
                          isOpenDetail={isOpenDetail}
                          setOpenLogin={setOpenLogin}
                          setReturnUrl={setReturnUrl}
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
                          isOpenDetail={isOpenDetail}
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
                        isOpenDetail={isOpenDetail}
                        linkToPageDetail={linkToPageDetail}
                      />
                    );
                  })}
                </CandidateList>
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
              isOpenDetail={isOpenDetail}
              linkToPageDetail={linkToPageDetail}
            />
          </CandidateListWrapper>

          {!isMobile && isOpenDetail && (
            <SidebarDetail
              citiesConfig={citiesConfig}
              jobConfig={jobFilterConfig}
              authorized={authorized}
              totalView={totalView}
              user_id={selectedUserId}
              onReload={onPaymentSuccess}
              isMobile={isMobile}
              setOpenLogin={setOpenLogin}
              setReturnUrl={setReturnUrl}
              setOpenUpdateInfo={setOpenUpdateInfo}
              hasNoInfo={hasNoInfo}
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
    </div>
  );
};

export default CandidateListing;
