import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PerformanceAndAutoApplyWrapper = styled.div`
  display: flex;
  gap: 16px;
  margin: 0 24px 0 0;

  ${device.down.md`
    margin: 0;
  `}
`;

export const ActionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  width: 70%;

  .title {
    font-weight: 700;
    font-size: 16px;
    line-height: 150%;
    color: #000000;
  }

  ${device.down.md`
    gap: 16px;
    width: 100%;
    border-radius: 0;
  `}
`;

export const SubInfoWrapper = styled.div`
  display: flex;
  gap: 24px;

  ${device.down.md`
    gap: 8px;
  `}
`;

export const SubInfo = styled.div`
  background-color: #ecedef;
  padding: 8px 16px;
  width: 100%;
  border-radius: 8px;

  .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #808089;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  .content {
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    color: #000000;

    ${device.down.md`
      font-size: 14px;
      line-height: 21px;
    `}
  }

  ${device.down.md`
    width: 100%;
    padding: 8px;
  `}
`;

export const AutoApplyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid #aca2dc;
  background-color: #f3f1fe;
  border-radius: 8px;
  padding: 12px;
  width: 30%;
  position: relative;

  ${device.down.md`
    width: 100%;
  `}
`;

export const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;

  > span {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
  }
`;

export const Content = styled.div`
  font-size: 13px;
  line-height: 150%;
`;

export const Times = styled.div`
  font-size: 10px;
  line-height: 150%;

  background-color: #fff5c7;
  border-radius: 4px;
  padding: 2px 4px;
  width: fit-content;
`;
