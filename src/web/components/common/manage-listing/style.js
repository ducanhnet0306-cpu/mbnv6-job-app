import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ManageListingContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 671px;
  ${device.up.lg`
    min-width: var(--employer-container-width);
  `}

  ${device.down.md`
    gap: 1px;
  `}
`;
