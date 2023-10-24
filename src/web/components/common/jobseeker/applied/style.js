import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const AppliedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 32px;
`;

export const AppliedHeader = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;

  ${device.down.md`
    padding: 0 16px 0 16px;
  `}
`;

export const AppliedList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  background-color: var(--state-white);
`;
