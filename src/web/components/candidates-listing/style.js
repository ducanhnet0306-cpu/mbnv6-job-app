import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ListingContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;

export const ListingMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const CandidatesContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: var(--employer-container-width);

  ${device.down.lg`
    width: 100%;
  `}
`;

export const CandidatesContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    gap: 0
  `}
`;
