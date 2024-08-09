import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PurchaseServiceContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  padding: 0;
  margin-top: 0;
  margin-bottom: 160px;

  ${device.up.lg`
    max-width: 798px;
    margin-top: 48px;
      margin-bottom: 120px;
  `};
`;

export const PurchaseTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;

  > p {
    font-size: 14px;
    line-height: 21px;
  }
  > h1 {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
  }
`;
