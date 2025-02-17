import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const BusinessTitle = styled.div`
  font-weight: 600;
  font-size: 24px;
  margin: 24px 0;
`;

export const BusinessSubtitle = styled.p`
  font-size: 12px;
  line-height: 18px;
  margin-bottom: 8px;
`;

export const BusinessListingWrapper = styled.div`
  display: flex;
  gap: 24px;
  margin-bottom: 32px;

  ${device.down.md`
    flex-direction: column;
    gap: 16px;
  `}
`;
