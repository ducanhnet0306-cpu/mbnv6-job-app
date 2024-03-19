import { manageServices } from '@/services/manage-services';
import React, { useEffect, useState } from 'react';
import {
  ManageListingListMobileContainer,
  ManageListingListMobileItem,
  PaginationWrapper
} from './style';
import Pagination from '@/components/common/pagination';
import { ManageListingNotFound, PopupDescribe, PopupPushAuto } from '../style';

const ManageListingListMobile = ({
  classifieds,
  fetchAfterAction,
  onPageChange,
  pagination,
  activePushAuto,
  setActivePushAuto,
  activeDescribe,
  setActiveDescribe,
  dataDescribe,
  setDataDescribe,
  isBuySucceed,
  setIsBuySucceed
}) => {
  const [dataTracking, setDataTracking] = useState({});
  const [classifiedItem, setClassifiedItem] = useState({});
  const [classifiedTracking, setClassifiedTracking] = useState([]);
  const [totalApplied, setTotalApplied] = useState([]);

  useEffect(() => {
    if (classifieds.length > 0) {
      let list = [];
      classifieds.forEach(item => list.push(item.id));
      getClassifiedsTracking(list);
      getTotalApplied(list);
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

  const getTotalApplied = async list => {
    const resp = await manageServices.getTotalApplied({ ids: list });

    if (resp.success) {
      setTotalApplied(resp.data);
    }
  };

  const updateDataTracking = async id => {
    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setDataTracking(resp.data[0]);
      }
    }, 5000);
  };

  if (classifieds.length == 0) {
    return <ManageListingNotFound minHeight="calc(559px + 150px)" />;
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
            totalApplied={totalApplied.find(
              e => e.classified_id === classified.id
            )}
            fetchAfterAction={fetchAfterAction}
            key={classified.id}
            activePushAuto={activePushAuto}
            setActivePushAuto={setActivePushAuto}
            activeDescribe={activeDescribe}
            setActiveDescribe={setActiveDescribe}
            setClassifiedItem={setClassifiedItem}
            dataDescribe={dataDescribe}
            setDataDescribe={setDataDescribe}
            isBuySucceed={isBuySucceed}
            setIsBuySucceed={setIsBuySucceed}
            dataTracking={dataTracking}
            updateDataTracking={updateDataTracking}
          />
        ))}

      <PaginationWrapper>
        <Pagination
          pagination={pagination}
          onPageChange={onPageChange}
          isChangeColor={true}
        />
      </PaginationWrapper>

      {activePushAuto && (
        <PopupPushAuto
          open={activePushAuto}
          setOpen={setActivePushAuto}
          classified={classifiedItem}
          updateDataTracking={updateDataTracking}
        />
      )}

      {activeDescribe && (
        <PopupDescribe
          activeDescribe={activeDescribe}
          setActiveDescribe={setActiveDescribe}
          dataDescribe={dataDescribe}
          classified={classifiedItem}
          updateDataTracking={updateDataTracking}
          setIsBuySucceed={setIsBuySucceed}
        />
      )}
    </ManageListingListMobileContainer>
  );
};

export default ManageListingListMobile;
