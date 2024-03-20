import { useAppContext } from '@/context';
import React, { useEffect, useState } from 'react';
import ManageListingListMobile from './mobile';
import ManageListingListPC from './desktop';
import queryString from 'query-string';
import { toast } from 'react-toastify';
import { manageServices } from '@/services/manage-services';
import { useRouter } from 'next/router';

const ManageListingList = ({
  classifieds,
  fetchAfterAction,
  onPageChange,
  pagination
}) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    }
  } = useAppContext();
  const router = useRouter();

  const [activePushAuto, setActivePushAuto] = useState(false);
  const [activeDescribe, setActiveDescribe] = useState(false);
  const [dataDescribe, setDataDescribe] = useState({});
  const [isBuySucceed, setIsBuySucceed] = useState(false);
  const [activeHistory, setActiveHistory] = useState(false);

  useEffect(() => {
    if (authorized) {
      if (location.hash) {
        const hash = queryString.parse(location.hash, { parseNumbers: true });
        const { classified_id, action, payment_success } = hash;

        if (classified_id && action) {
          if (action === 'push_auto') {
            setActivePushAuto(true);
          } else if (action === 'push_now') {
            pushClassified(classified_id);

            delete hash.action;
            delete hash.classified_id;
            router.replace({
              pathname: router.pathname,
              hash: queryString.stringify(hash)
            });
          }
        }

        if (payment_success && payment_success === 1) {
          toast.success('Nạp tiền thành công, tiếp tục chọn để mua dịch vụ');
        }
      }
    }
  }, [authorized, location.hash]);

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
        />
      )}
    </>
  );
};

export default ManageListingList;
