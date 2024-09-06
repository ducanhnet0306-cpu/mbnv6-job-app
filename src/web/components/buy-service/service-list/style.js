import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ServiceWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${device.down.md`
    background-color: #ffffff;
    gap: 0;
  `}
`;

export const CandidateLink = styled.a`
  color: var(--default);
  text-decoration: underline;
  text-underline-offset: 2px;
`;
