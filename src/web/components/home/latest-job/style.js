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
    border: none;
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

export const LatestJobTitleWrapper = styled.div`
  padding: 0 24px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  ${device.down.md`
    padding: 0 16px 16px 16px;
  `}
  .title-content {
    display: flex;
    flex-direction: column;
  }
`;

export const LatestJobTitle = styled.div`
  display: flex;
  gap: 12px;

  .title {
    font-size: 24px;
    font-weight: 700;
    line-height: 36px;

    ${device.down.lg`
    font-size: 18px;
    line-height: 27px;
  `}
  }

  ${device.down.lg`
    padding-top: 16px;
    font-size: 18px;
    line-height: 27px;
    gap: 8px;
  `}
`;

export const LatestJobSubTitle = styled.div`
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: #000;

  ${device.down.md`
    font-size: 14px;
    line-height: 21px;
  `}
`;

export const LatestJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  padding: 0 8px 0 24px;

  ${device.down.lg`
    padding: 0 16px;
    flex-direction: column;
  `}
`;

export const ViewMore = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #003a9b;
  text-decoration: underline;
  cursor: pointer;
  ${device.down.lg`
    font-size: 14px;
   font-weight: 400;
   margin-top: 16px;
  `}
`;
