import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const LatestJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  border: solid 1px #dfe7eb;
  padding: 16px 0 24px 0;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
  `}
`;

export const LatestJobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const LatestJobTitle = styled.h2`
  padding: 0 16px;
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 24px;
  line-height: 32px;

  ${device.down.lg`
    padding: 16px;
    font-size: 18px;
    line-height: 27px;
  `}
`;

export const LatestJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  padding: 0 8px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 1px;
  `}
`;
