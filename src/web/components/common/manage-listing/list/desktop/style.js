import styled from 'styled-components';
import {
  ClassifiedBadge,
  ClassifiedPerformance,
  ClassifiedStatus,
  InfoClassified,
  RenderButtonsClassified,
  renderButtonsPopupClassified
} from '../style';
import { useEffect, useState } from 'react';
import { device } from '@/styles/break-points';
import { manageServices } from '@/services/manage-services';

export const ManageListingListPCContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px;
  border-radius: 4px;
  background-color: #fff;
`;

const ManageListingListPCItemWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: 1px solid #ecedef;
  border-radius: 4px;
  padding: 16px;
`;

const InfoClassifiedWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const InfoClassifiedDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 578px;

  ${device.down.lg`
    min-width: calc(50% - 16px);
  `}
`;

const InfoClassifiedButtonsWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
`;

const LineVertical = styled.div`
  width: 1px;
  background: #d9d9d9;
  border-radius: 1px;
`;

export const ManageListingListPCItem = ({
  item,
  classifiedTracking,
  totalApplied,
  fetchAfterAction,
  activePushAuto,
  setActivePushAuto,
  activeDescribe,
  setActiveDescribe,
  setClassifiedItem,
  dataDescribe,
  setDataDescribe,
  isBuySucceed,
  setIsBuySucceed,
  dataTracking,
  updateDataTracking
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({});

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
    if (data && data.is_updating && !isLoading) {
      setTimeout(() => {
        updateDataTracking(item.id);
      }, 5000);
    }
  }, [data, isLoading]);

  return (
    <ManageListingListPCItemWrapper key={item.id}>
      <ClassifiedBadge serviceId={item.service_id} />
      <ClassifiedStatus item={item} />
      <InfoClassifiedWrapper>
        <InfoClassifiedDetailWrapper>
          <InfoClassified item={item} />

          <InfoClassifiedButtonsWrapper>
            <RenderButtonsClassified
              item={item}
              fetchAfterAction={fetchAfterAction}
              updateDataTracking={updateDataTracking}
              activePushAuto={activePushAuto}
              setActivePushAuto={setActivePushAuto}
              activeDescribe={activeDescribe}
              setActiveDescribe={setActiveDescribe}
              setClassifiedItem={setClassifiedItem}
              dataDescribe={dataDescribe}
              setDataDescribe={setDataDescribe}
              isBuySucceed={isBuySucceed}
              setIsBuySucceed={setIsBuySucceed}
            />
            {renderButtonsPopupClassified(item, fetchAfterAction)}
          </InfoClassifiedButtonsWrapper>
        </InfoClassifiedDetailWrapper>

        <LineVertical />

        <ClassifiedPerformance
          data={data}
          item={item}
          totalApplied={totalApplied}
        />
      </InfoClassifiedWrapper>
    </ManageListingListPCItemWrapper>
  );
};

export const PaginationWrapper = styled.div`
  display: flex;
  flex-grow: 1;
  align-items: end;
  justify-content: flex-end;
  margin-top: 32px;
  padding-right: 16px;
  ${device.down.md`
    justify-content: center;
    margin: 20px auto;
    padding-right: 0;
  `}
`;
