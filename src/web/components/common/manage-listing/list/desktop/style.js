import styled from 'styled-components';
import { Circle, StatusWrapper } from '../style';

export const ManageListingListPCContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px;
  border-radius: 4px;
  background-color: #fff;
`;

const ManageListingListPCItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: 1px solid #ecedef;
  border-radius: 4px;
  padding: 16px;
`;

const InfoWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

export const ManageListingListPCItem = ({ item }) => {
  return (
    <ManageListingListPCItemWrapper key={item.id}>
      <StatusWrapper color={item.status_color}>
        <Circle color={item.status_color} />
        <span>{item.status_name}</span>
      </StatusWrapper>

      <InfoWrapper></InfoWrapper>
    </ManageListingListPCItemWrapper>
  );
};
