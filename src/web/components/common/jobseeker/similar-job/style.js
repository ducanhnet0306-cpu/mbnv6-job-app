import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SimilarJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 32px;
  background-color: var(--state-white);

  ${device.down.md`
    margin-top: 8px;
  `}
`;

export const SimilarJobHeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.md`
    margin-top: 24px;
    padding: 0 16px 0 16px;
  `}
`;

export const SimilarJobTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
`;

export const SimilarJobSubTitle = styled.div`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

export const SimilarJobList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  background-color: var(--state-white);

  ${device.down.md`
    gap: 1px;
    padding: 0;
    padding-bottom: 24px;
  `}
`;
