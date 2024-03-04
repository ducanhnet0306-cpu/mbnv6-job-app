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
  justify-content: flex-start;
`;

export const ManageListingListMobileItem = ({
  item,
  dataTracking,
  updateDataTracking,
  fetchAfterAction
}) => {
  return (
    <ManageListingListMobileItemWrapper key={item.id}>
      <ClassifiedBadge serviceId={item.service_id} />
      <ClassifiedStatus item={item} />

      <InfoClassified item={item} />
      <ClassifiedPerformance data={dataTracking} item={item} />

      <ButtonsAction>
        {renderButtonsClassified(item, updateDataTracking, fetchAfterAction)}
        {renderButtonsPopupClassified(item, fetchAfterAction)}
      </ButtonsAction>
    </ManageListingListMobileItemWrapper>
  );
};

export const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
