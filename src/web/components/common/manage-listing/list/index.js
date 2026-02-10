import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import ManageListingListMobile from './mobile';
import ManageListingListPC from './desktop';
import queryString from 'query-string';
import { toast } from 'react-toastify';
import { manageServices } from '@/services/manage-services';
import { Constant } from '@/resources';
import { isAccountHasDeposit } from '@/utils/common';
import { usePathname, useRouter } from 'next/navigation';

const defaultConfirmBox = {
  image: '',
  title: '',
  onConfirm: () => {}
};

const ManageListingList = ({
  classifieds,
  fetchAfterAction,
  onPageChange,
  pagination,
  loading,
  setLoading,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized, self, loginInfo }
    }
  } = useAppContext();
  const router = useRouter();
  const pathName = usePathname();

  const [isBuySucceed, setIsBuySucceed] = useState(false);
  const [activeHistory, setActiveHistory] = useState(false);
  const [activeServiceHistory, setActiveServiceHistory] = useState(false);
  const [selectedClassified, setSelectedClassified] = useState(null);
  const [isOpenConfirmBox, setIsOpenConfirmBox] = useState(false);
  const [infoConfirmBox, setInfoConfirmBox] = useState(defaultConfirmBox);
  const [warningJobType, setWarningJobType] = useState(false);
  const [showBoxPromotion, setShowBoxPromotion] = useState(false);
  const [openPushService, setOpenPushService] = useState(false);
  const [openBenefit, setOpenBenefit] = useState(false);

  useEffect(() => {
    if (authorized && location.hash) {
      const hash = queryString.parse(location.hash, { parseNumbers: true });
      const { classified_id, action, payment_success } = hash;

      // Nạp tiền thành công cần mở lại popup đẩy tin.
      if (classified_id && action && payment_success === 1) {
        toast.success('Nạp tiền thành công, tiếp tục chọn để mua dịch vụ');

        openModalUpJob(classified_id, action);

        delete hash.action;
        delete hash.classified_id;
        delete hash.payment_success;

        router.replace({
          pathname: pathName,
          hash: queryString.stringify(hash)
        });
      }
    }
  }, [authorized, location.hash]);

  useEffect(() => {
    const isDeposit = isAccountHasDeposit(loginInfo);
    setShowBoxPromotion(isDeposit);
  }, [loginInfo]);

  const openModalUpJob = async (classified_id, action) => {
    const resp = await manageServices.getClassifieds({
      classified_id: classified_id,
      site_id: Constant.siteId
    });
    if (resp.success && resp.data?.length > 0) {
      setSelectedClassified(resp.data[0]);

      if (action == 'push_service') {
        setOpenPushService(true);
      }
    }
  };

  return (
    <>
      {isMobile ? (
        <ManageListingListMobile
          classifieds={classifieds}
          fetchAfterAction={fetchAfterAction}
          pagination={pagination}
          onPageChange={onPageChange}
          isBuySucceed={isBuySucceed}
          setIsBuySucceed={setIsBuySucceed}
          activeHistory={activeHistory}
          setActiveHistory={setActiveHistory}
          selectedClassified={selectedClassified}
          setSelectedClassified={setSelectedClassified}
          activeServiceHistory={activeServiceHistory}
          setActiveServiceHistory={setActiveServiceHistory}
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          infoConfirmBox={infoConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
          loading={loading}
          setLoading={setLoading}
          categoryConfig={categoryConfig}
          warningJobType={warningJobType}
          setWarningJobType={setWarningJobType}
          showBoxPromotion={showBoxPromotion}
          setShowBoxPromotion={setShowBoxPromotion}
          openPushService={openPushService}
          setOpenPushService={setOpenPushService}
          openBenefit={openBenefit}
          setOpenBenefit={setOpenBenefit}
        />
      ) : (
        <ManageListingListPC
          classifieds={classifieds}
          fetchAfterAction={fetchAfterAction}
          pagination={pagination}
          onPageChange={onPageChange}
          isBuySucceed={isBuySucceed}
          setIsBuySucceed={setIsBuySucceed}
          activeHistory={activeHistory}
          setActiveHistory={setActiveHistory}
          selectedClassified={selectedClassified}
          setSelectedClassified={setSelectedClassified}
          activeServiceHistory={activeServiceHistory}
          setActiveServiceHistory={setActiveServiceHistory}
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          infoConfirmBox={infoConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
          loading={loading}
          setLoading={setLoading}
          categoryConfig={categoryConfig}
          warningJobType={warningJobType}
          setWarningJobType={setWarningJobType}
          showBoxPromotion={showBoxPromotion}
          setShowBoxPromotion={setShowBoxPromotion}
          openPushService={openPushService}
          setOpenPushService={setOpenPushService}
          openBenefit={openBenefit}
          setOpenBenefit={setOpenBenefit}
        />
      )}
    </>
  );
};

export default ManageListingList;
