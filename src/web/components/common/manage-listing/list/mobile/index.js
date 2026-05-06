import { manageServices } from '@/services/manage-services';
import { useEffect, useState } from 'react';
import {
  ManageListingListMobileContainer,
  ManageListingListMobileItem,
  PaginationWrapper
} from './style';
import ListingPagination from '@/components/listing/pagination';
import {
  ConfirmBox,
  PopupHistory,
  PopupServiceHistory,
  PopupSucceed
} from '../style';
import { Constant } from '@/resources';
import ClassifiedCardSkeleton from '../../skeleton';
import dynamic from 'next/dynamic';
import { ListingNotFound } from '../not-found';
import BoxDeposit from '../box-deposit';

const ModalWarningJob = dynamic(() => import('../modal/modal-warning-job'), {
  ssr: false
});
const PushService = dynamic(() => import('../../push-popup/push-service'), {
  ssr: false
});
const BenefitPopup = dynamic(() => import('../modal/benefit-popup'), {
  ssr: false
});

const ManageListingListMobile = ({
  classifieds,
  fetchAfterAction,
  onPageChange,
  pagination,
  isBuySucceed,
  setIsBuySucceed,
  activeHistory,
  setActiveHistory,
  selectedClassified,
  setSelectedClassified,
  activeServiceHistory,
  setActiveServiceHistory,
  isOpenConfirmBox,
  setIsOpenConfirmBox,
  infoConfirmBox,
  setInfoConfirmBox,
  categoryConfig,
  loading,
  setLoading,
  warningJobType,
  setWarningJobType,
  showBoxPromotion,
  setShowBoxPromotion,
  openPushService,
  setOpenPushService,
  openBenefit,
  setOpenBenefit
}) => {
  const [dataTracking, setDataTracking] = useState({});
  const [classifiedTracking, setClassifiedTracking] = useState([]);
  const [activeTab, setActiveTab] = useState('waiting_push');
  const [dataHistoryPush, setDataHistoryPush] = useState({});

  useEffect(() => {
    if (classifieds.length > 0) {
      let list = [];
      classifieds.forEach(item => list.push(item.id));
      getClassifiedsTracking(list);
    }
  }, [classifieds]);

  const getClassifiedsTracking = async list => {
    const resp = await manageServices.getClassifiedsTracking({
      classified_id: list
    });

    if (resp.success) {
      setClassifiedTracking(resp.data);
    }
  };

  const updateDataTracking = async id => {
    setDataTracking({
      is_updating: true,
      message: 'Đang cập nhật vị trí tin đăng',
      is_interval: true
    });

    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setDataTracking(resp.data[0]);
      }
    }, 5000);
  };

  /** Up now job hiện tại đang bị bất đồng bộ is_updating,
   * cần check theo data.sort để biết trạng thái update position. */
  const updateDataTrackingUpNow = id => {
    const currentTracking = classifiedTracking.find(
      i => i.classified_id === id
    );
    setDataTracking({
      is_updating: true,
      message: 'Đang cập nhật vị trí tin đăng',
      is_interval: true
    });

    setTimeout(() => {
      let count = 1;
      const iid = setInterval(async () => {
        if (count > Constant.maxGetTracking) {
          clearInterval(iid);
        } else {
          const resp = await manageServices.getClassifiedsTracking({
            classified_id: [id]
          });

          if (resp.success && resp.data && resp.data[0]) {
            const data = resp.data[0];

            if (data.sort !== currentTracking.sort) {
              setDataTracking(data);
              clearInterval(iid);
            }
          }
          count++;
        }
      }, Constant.trackingIntervals);
    }, 3000);
  };

  if (loading) {
    return (
      <ManageListingListMobileContainer>
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <ClassifiedCardSkeleton key={index} />
          ))}
      </ManageListingListMobileContainer>
    );
  }

  if (!loading && classifieds.length == 0) {
    return (
      <ListingNotFound
        minHeight="calc(559px + 150px)"
        showBoxPromotion={showBoxPromotion}
        setShowBoxPromotion={setShowBoxPromotion}
        isEmptyClassifieds={true}
      />
    );
  }

  return (
    <ManageListingListMobileContainer>
      {classifieds &&
        classifieds.map(classified => (
          <ManageListingListMobileItem
            item={classified}
            classifiedTracking={classifiedTracking.find(
              e => e.classified_id === classified.id
            )}
            fetchAfterAction={fetchAfterAction}
            key={classified.id}
            setSelectedClassified={setSelectedClassified}
            dataTracking={dataTracking}
            updateDataTracking={updateDataTracking}
            setActiveHistory={setActiveHistory}
            setActiveServiceHistory={setActiveServiceHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
            categoryConfig={categoryConfig}
            setWarningJobType={setWarningJobType}
            setLoading={setLoading}
            setOpenPushService={setOpenPushService}
            dataHistoryPush={dataHistoryPush}
            setDataHistoryPush={setDataHistoryPush}
            setOpenBenefit={setOpenBenefit}
          />
        ))}

      <PaginationWrapper>
        <ListingPagination
          activePage={pagination.page}
          totalPage={Math.ceil(pagination.totalRows / pagination.rowPerPage)}
          onPageChange={onPageChange}
          loading={loading}
        />
      </PaginationWrapper>

      {showBoxPromotion && (
        <BoxDeposit setShowBoxPromotion={setShowBoxPromotion} />
      )}

      {openPushService && (
        <PushService
          open={openPushService}
          onClose={() => setOpenPushService(false)}
          classified={selectedClassified}
          categoryConfig={categoryConfig}
          updateDataTracking={updateDataTrackingUpNow}
          setIsBuySucceed={setIsBuySucceed}
          setWarningJobType={setWarningJobType}
          fetchAfterAction={fetchAfterAction}
        />
      )}

      {openBenefit && (
        <BenefitPopup
          onClose={() => setOpenBenefit(false)}
          classified={selectedClassified}
          fetchAfterAction={fetchAfterAction}
        />
      )}

      {isBuySucceed && (
        <PopupSucceed
          open={isBuySucceed}
          setOpen={setIsBuySucceed}
          setActiveHistory={setActiveHistory}
        />
      )}

      {activeHistory && (
        <PopupHistory
          open={activeHistory}
          setOpen={setActiveHistory}
          classified={selectedClassified}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setOpenPushService={setOpenPushService}
          dataHistoryPush={dataHistoryPush}
        />
      )}

      {activeServiceHistory && (
        <PopupServiceHistory
          open={activeServiceHistory}
          setOpen={setActiveServiceHistory}
          classified={selectedClassified}
        />
      )}

      {isOpenConfirmBox && (
        <ConfirmBox
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          image={infoConfirmBox.image}
          title={infoConfirmBox.title}
          onConfirm={infoConfirmBox.onConfirm}
        />
      )}

      {warningJobType && (
        <ModalWarningJob
          visible={warningJobType}
          onCancel={() => setWarningJobType(false)}
        />
      )}
    </ManageListingListMobileContainer>
  );
};

export default ManageListingListMobile;
