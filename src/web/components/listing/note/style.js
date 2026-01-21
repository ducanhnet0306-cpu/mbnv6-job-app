import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';

export const ContentClassifiedEmpty = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  padding: 16px;
  margin-bottom: 8px;
  border-radius: 16px;
  background-color: var(--state-white);

  ${props =>
    props.$isNotFound &&
    css`
      margin: 8px 0;
    `}

  img {
    width: 180px;
    height: 180px;
  }

  ${device.down.lg`
    padding: 8px 16px;
    gap: 8px;
    border-radius: 4px;
    
    img {
      width: 98px;
      height: 98px;
    }
  `}
`;

export const ExpireText = styled.p`
  margin-top: 12px;
  color: #c8152b;
  font-size: 16px;
`;

export const EmptyText = styled.div`
  color: var(--cement-darkest);
  font-size: 15px;

  h3 {
    line-height: 22.5px;

    font-weight: 700;
    margin-bottom: 6px;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;

    h3 {
      font-size: 14px;
      line-height: 21px;
    }
  `}
`;
