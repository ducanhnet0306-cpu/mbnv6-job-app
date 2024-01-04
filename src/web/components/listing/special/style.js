import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SpecialWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 2px;
  background-color: #fff;
  padding: 0 16px 16px;

  ${device.down.lg`
    border: none;
    border-radius: 0;
    gap: 24px;
    padding: 0 16px 24px;
  `}
`;
