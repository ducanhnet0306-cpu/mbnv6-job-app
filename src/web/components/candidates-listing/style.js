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

export const CandidatesWrapper = styled.div`
  display: flex;
`;

export const SidebarCommon = styled.div`
  background-color: #fafcff;
  padding: 16px 0;
  width: 20%;

  ${device.down.md`
    width: 0;
  `}
`;

export const CandidatesContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 80%;

  ${device.down.md`
    width: 100%;
    gap: 0;
  `}
`;

export const CandidatesContentHeader = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  background-color: #ffff;
`;

export const CandidatesContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 40px 24px 40px;

  ${device.down.md`
    padding: 0;
  `}
`;
