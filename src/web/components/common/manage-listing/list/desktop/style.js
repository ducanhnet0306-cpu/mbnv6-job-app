import styled from 'styled-components';
import {
  ClassifiedBadge,
  ClassifiedPerformance,
  ClassifiedStatus,
  InfoClassified,
  renderButtonsClassified,
  renderButtonsPopupClassified
} from '../style';
import { useEffect } from 'react';
import { device } from '@/styles/break-points';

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
  dataTracking,
  updateDataTracking,
  fetchAfterAction
}) => {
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
              updateDataTracking,
              fetchAfterAction
            )}
            {renderButtonsPopupClassified(item, fetchAfterAction)}
          </InfoClassifiedButtonsWrapper>
        </InfoClassifiedDetailWrapper>

        <LineVertical />

        <ClassifiedPerformance data={dataTracking} item={item} />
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
