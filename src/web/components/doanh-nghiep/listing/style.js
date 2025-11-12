import { device } from '@/styles/break-points';
import styled from 'styled-components';

const DisplayFlex = styled.div`
  display: flex;
`;

export const BusinessWrapper = styled(DisplayFlex)`
  gap: 16px;
  flex-direction: column;
  width: 100%;

  ${device.down.md`
    gap: 12px;
  `}
`;

export const BusinessItemWrapper = styled(DisplayFlex)`
  position: relative;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid #ecedef;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  overflow: hidden;

  ${device.up.md`
    &:hover {
      box-shadow: 1px 6px 6px 0px #0000011a;
    }
  `}
`;

export const BusinessItemInfo = styled(DisplayFlex)`
  gap: 12px;
  align-items: center;

  > img {
    width: 80px;
    height: 80px;

    ${device.down.lg`
        width: 64px;
        height: 64px;
    `}
  }
`;

export const BusinessInfo = styled(DisplayFlex)`
  flex-direction: column;
  gap: 8px;
  width: 100%;

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`;

export const BusinessName = styled(DisplayFlex)`
  gap: 8px;
  justify-content: space-between;
  align-items: center;

  .name {
    font-weight: 600;
    font-size: 14px;
    line-height: 21px;
    color: #000000;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;

    ${device.down.md`
      -webkit-line-clamp: 3;
      width: calc(100% - 16px);
    `}
  }

  .partner {
    background-color: #f26622;
    font-weight: 600;
    font-size: 12px;
    line-height: 18px;
    color: #ffffff;
    text-align: center;
    padding: 3px 0;
    border-radius: 6px;
    height: 24px;
    width: 72px;
    flex: none;

    ${device.down.md`
      display: inline-block;
      height: 18px;
      width: 57px;
      padding: 1px 0;
    `}
  }
`;

export const BusinessSubInfo = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const BusinessItemBadge = styled(DisplayFlex)`
  gap: 4px;
  flex-wrap: wrap;
`;

export const BusinessBadge = styled(DisplayFlex)`
  gap: 4px;
  background-color: #f4f3f6;
  border-radius: 4px;
  padding: 4px 8px;

  img {
    width: 16px;
    height: 16px;
  }

  span {
    font-size: 12px;
    line-height: 18px;
    color: #000000;
  }
`;

export const PaginationWrapper = styled.div`
  text-align: center;
  margin-top: 8px;
  ${device.down.lg`
    text-align: center;
    margin-bottom: 24px;
    margin-top: 0;
  `}
`;

export const NotfoundWrapper = styled(DisplayFlex)`
  flex-direction: column;
  gap: 12px;
  align-items: center;
  width: 100%;
  margin-top: 45px;

  > img {
    width: 320px;
    height: 320px;

    ${device.down.md`
        width: 138px;
        height: 150px;
    `}
  }
`;

export const ContentNotFound = styled(DisplayFlex)`
  flex-direction: column;
  gap: 4px;
  justify-content: center;
  align-items: center;

  > span {
    font-size: 15px;
    line-height: 22.5px;

    ${device.down.md`
      font-size: 15px;
      line-height: 22.5px;
      text-align: center;
    `}
  }

  .content {
    font-weight: 600;
    font-size: 18px;
    line-height: 27px;
    color: #000000;

    ${device.down.md`
      font-size: 15px;
      line-height: 22.5px;
    `}
  }
`;

export const BusinessNameMobile = styled.span`
  z-index: 2;
  position: relative;
  font-size: 14px;
  line-height: 21px;
  font-weight: 700;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #000000;

  .partner {
    color: #f85f18;
    font-weight: 700;
    font-size: 14px;
    line-height: 21px;
  }

  .line {
    display: inline-block;
    width: 0.5px;
    height: 16px;
    background: #64646d;
    margin: 0 4px 2px 4px;
    vertical-align: middle;
  }
  .title-org {
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #000000;

    &.level3 {
      ${device.down.lg`
        width: calc(100% - 16px);
      `}
    }
    .icon-verify {
      margin-left: 4px;
      position: relative;
      top: 2px;
    }
  }
`;
