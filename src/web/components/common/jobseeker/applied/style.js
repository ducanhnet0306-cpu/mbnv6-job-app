import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const AppliedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #ffffff;
  margin: 0 24px 0 0;
  border-radius: 8px;

  ${device.down.md`
    margin: 0;
    border-radius: 0;
  `}
`;

export const AppliedHeader = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  padding-left: 16px;
`;

export const AppliedList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  background-color: var(--state-white);
`;
