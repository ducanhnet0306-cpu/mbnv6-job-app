import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import ManageListingListMobile from './mobile';
import ManageListingListPC from './desktop';
import queryString from 'query-string';
import { toast } from 'react-toastify';
import { manageServices } from '@/services/manage-services';
import { useRouter } from 'next/router';
import { Constant } from '@/resources';
import { isAccountHasDeposit } from '@/utils/common';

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

  const [activePushAuto, setActivePushAuto] = useState(false);
  const [activeDescribe, setActiveDescribe] = useState(false);
  const [dataDescribe, setDataDescribe] = useState({});
  const [isBuySucceed, setIsBuySucceed] = useState(false);
  const [activeHistory, setActiveHistory] = useState(false);
  const [activeServiceHistory, setActiveServiceHistory] = useState(false);
  const [selectedClassified, setSelectedClassified] = useState(null);
  const [isOpenConfirmBox, setIsOpenConfirmBox] = useState(false);
  const [infoConfirmBox, setInfoConfirmBox] = useState(defaultConfirmBox);
  const [warningJobType, setWarningJobType] = useState(false);
  const [showBoxPromotion, setShowBoxPromotion] = useState(false);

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
          pathname: router.pathname,
          hash: queryString.stringify(hash)
        });
      }
    }
  }, [authorized, location.hash]);

  useEffect(() => {
    const isDeposit = isAccountHasDeposit(self, loginInfo);
    setShowBoxPromotion(isDeposit);
  }, [self, loginInfo]);

  const openModalUpJob = async (classified_id, action) => {
    const resp = await manageServices.getClassifieds({
      id: classified_id,
      site_id: Constant.siteId
    });
    if (resp.success && resp.data?.length > 0) {
      setSelectedClassified(resp.data[0]);

      if (action === 'push_auto') {
        setActivePushAuto(true);
      } else {
        pushClassified(classified_id);
      }
    }
  };

  const pushClassified = async id => {
    const resp = await manageServices.pushClassified({ id: id });

    if (resp.success) {
      if (resp.data.is_popup) {
        setDataDescribe(resp.data);
        setActiveDescribe(true);
      } else {
        setActiveDescribe(false);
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
          activePushAuto={activePushAuto}
          setActivePushAuto={setActivePushAuto}
          activeDescribe={activeDescribe}
          setActiveDescribe={setActiveDescribe}
          dataDescribe={dataDescribe}
          setDataDescribe={setDataDescribe}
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
        />
      ) : (
        <ManageListingListPC
          classifieds={classifieds}
          fetchAfterAction={fetchAfterAction}
          pagination={pagination}
          onPageChange={onPageChange}
          activePushAuto={activePushAuto}
          setActivePushAuto={setActivePushAuto}
          activeDescribe={activeDescribe}
          setActiveDescribe={setActiveDescribe}
          dataDescribe={dataDescribe}
          setDataDescribe={setDataDescribe}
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
        />
      )}
    </>
  );
};

export default ManageListingList;
