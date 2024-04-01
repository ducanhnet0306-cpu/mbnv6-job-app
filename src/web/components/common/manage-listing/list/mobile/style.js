import styled from 'styled-components';
import {
  ClassifiedBadge,
  ClassifiedPerformance,
  ClassifiedStatus,
  InfoClassified,
  RenderButtonsClassified,
  RenderButtonsPopupClassified
} from '../style';
import { useEffect, useState } from 'react';
import { manageServices } from '@/services/manage-services';

export const ManageListingListMobileContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  background-color: #fff;
`;

const ManageListingListMobileItemWrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  border-radius: 4px;
  box-shadow: 0px 1px 8px 0px #0000001f;
`;

const ButtonsAction = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
`;

export const ManageListingListMobileItem = ({
  item,
  classifiedTracking,
  fetchAfterAction,
  totalApplied,
  setActivePushAuto,
  setActiveDescribe,
  setSelectedClassified,
  setDataDescribe,
  dataTracking,
  updateDataTracking,
  setActiveHistory,
  setActiveServiceHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox
}) => {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (Object.entries(dataTracking).length > 0) {
      if (classifiedTracking?.classified_id === dataTracking.classified_id) {
        setData(dataTracking);
      }
    } else {
      setData(classifiedTracking);
    }
  }, [dataTracking, classifiedTracking]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (data && data.is_updating && !data.is_interval && !isLoading) {
      setTimeout(() => {
        updateDataTracking(item.id);
      }, 5000);
    }
  }, [data, isLoading]);

  return (
    <ManageListingListMobileItemWrapper key={item.id}>
      <ClassifiedBadge serviceId={item.service_id} />
      <ClassifiedStatus item={item} />

      <InfoClassified item={item} />
      <ClassifiedPerformance
        data={data}
        item={item}
        totalApplied={totalApplied}
      />

      <ButtonsAction>
        <RenderButtonsClassified
          item={item}
          fetchAfterAction={fetchAfterAction}
          updateDataTracking={updateDataTracking}
          setActivePushAuto={setActivePushAuto}
          setActiveDescribe={setActiveDescribe}
          setSelectedClassified={setSelectedClassified}
          setDataDescribe={setDataDescribe}
          setActiveHistory={setActiveHistory}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
        />

        <RenderButtonsPopupClassified
          item={item}
          fetchAfterAction={fetchAfterAction}
          setActiveServiceHistory={setActiveServiceHistory}
          setSelectedClassified={setSelectedClassified}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
        />
      </ButtonsAction>
    </ManageListingListMobileItemWrapper>
  );
};

export const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
