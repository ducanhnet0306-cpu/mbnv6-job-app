import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const LatestJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  padding: 16px 0 0 0;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    gap: 16px;
    border-radius: 0;
    border: none;
  `}
`;

export const LatestJobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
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
  align-items: center;

  .title {
    font-size: 24px;
    font-weight: 700;
    line-height: 36px;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
    `}
  }

  ${device.down.lg`
    padding-top: 16px;
    gap: 8px;
  `}
`;

export const IconJobTitle = styled.img`
  width: 48px;
  height: 48px;

  ${device.down.md`
    width: 24px;
    height: 24px;
  `}
`;

export const ViewAllWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  padding: 8px 16px;
  gap: 8px;
  border: 1px solid #084ab9;
  border-radius: 8px;
  width: fit-content;
  height: fit-content;
  cursor: pointer;
`;

export const IconViewAll = styled.img`
  width: 24px;
  height: 24px;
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
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(328px, 1fr));
  row-gap: 16px;
  column-gap: 24px;
  padding: 0 24px 0 24px;

  ${device.down.lg`
    padding: 0 16px;
    gap: 8px;
  `}
`;

export const ViewMore = styled.div`
  a {
    font-weight: 700;
    font-size: 15px;
    line-height: 22.5px;
    color: #084ab9;
  }

  a::after {
    position: absolute;
    inset: 0;
    content: '';
    z-index: 2;
  }
`;

export const LineTop = styled.span`
  height: 1px;
  border-top: 1px solid #ecedef;
  display: block;
  margin: 12px 24px 16px 24px;
  ${device.down.md`
    display: none;
  `}
`;
