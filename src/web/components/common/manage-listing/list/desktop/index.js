import React, { useEffect, useState } from 'react';
import {
  ManageListingListPCContainer,
  ManageListingListPCItem,
  PaginationWrapper
} from './style';
import { manageServices } from '@/services/manage-services';
import Pagination from '@/components/common/pagination';
import {
  ConfirmBox,
  ManageListingNotFound,
  PopupDescribe,
  PopupHistory,
  PopupPushAuto,
  PopupServiceHistory,
  PopupSucceed
} from '../style';

const ManageListingListPC = ({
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
  setInfoConfirmBox
}) => {
  const [classifiedTracking, setClassifiedTracking] = useState([]);
  const [totalApplied, setTotalApplied] = useState([]);
  const [dataTracking, setDataTracking] = useState({});
  const [activeTab, setActiveTab] = useState('waiting_push');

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
    return <ManageListingNotFound minHeight="559px" />;
  }

  return (
    <ManageListingListPCContainer>
      {classifieds &&
        classifieds.map(classified => (
          <ManageListingListPCItem
            item={classified}
            classifiedTracking={classifiedTracking.find(
              e => e.classified_id === classified.id
            )}
            totalApplied={totalApplied.find(
              e => e.classified_id === classified.id
            )}
            fetchAfterAction={fetchAfterAction}
            key={classified.id}
            setActivePushAuto={setActivePushAuto}
            setActiveDescribe={setActiveDescribe}
            setSelectedClassified={setSelectedClassified}
            setDataDescribe={setDataDescribe}
            dataTracking={dataTracking}
            updateDataTracking={updateDataTracking}
            setActiveHistory={setActiveHistory}
            setActiveServiceHistory={setActiveServiceHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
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
          classified={selectedClassified}
          updateDataTracking={updateDataTracking}
          setIsBuySucceed={setIsBuySucceed}
          setActiveTab={setActiveTab}
        />
      )}

      {activeDescribe && (
        <PopupDescribe
          activeDescribe={activeDescribe}
          setActiveDescribe={setActiveDescribe}
          dataDescribe={dataDescribe}
          classified={selectedClassified}
          updateDataTracking={updateDataTracking}
          setIsBuySucceed={setIsBuySucceed}
          setActiveTab={setActiveTab}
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
    </ManageListingListPCContainer>
  );
};

export default ManageListingListPC;
