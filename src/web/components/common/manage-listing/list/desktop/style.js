import styled from 'styled-components';
import {
  ClassifiedBadge,
  ClassifiedPerformance,
  ClassifiedStatus,
  InfoClassified,
  renderButtonsClassified,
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
  fetchAfterAction
}) => {
  const [dataTracking, setDataTracking] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let data = classifiedTracking.find(e => e.classified_id === item.id);

    if (data) {
      setDataTracking(data);
    }
  }, [classifiedTracking]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (dataTracking.is_updating && !isLoading) {
      setTimeout(() => {
        updateDataTracking(item.id);
      }, 10000);
    }
  }, [dataTracking, isLoading]);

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

  return (
    <ManageListingListPCItemWrapper key={item.id}>
      <ClassifiedBadge serviceId={item.service_id} />
      <ClassifiedStatus item={item} />
      <InfoClassifiedWrapper>
        <InfoClassifiedDetailWrapper>
          <InfoClassified item={item} />

          <InfoClassifiedButtonsWrapper>
            {renderButtonsClassified(
              item,
              fetchAfterAction,
              updateDataTracking
            )}
            {renderButtonsPopupClassified(item, fetchAfterAction)}
          </InfoClassifiedButtonsWrapper>
        </InfoClassifiedDetailWrapper>

        <LineVertical />

        <ClassifiedPerformance
          data={dataTracking}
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
