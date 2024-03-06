import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ManageListingFilterContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px;
  border-radius: 4px;
  background-color: #fff;
`;

export const TitleFilter = styled.div`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
`;

export const FilterContentContainer = styled.div`
  display: flex;
  gap: 32px;

  ${device.up.lg`
    justify-content: space-between;
  `}
`;

export const FilterTabs = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const FilterInputs = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;
