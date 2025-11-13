import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PageContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px 16px 24px 16px;
  margin: 0 24px 0 0;
  position: relative;

  ${device.down.lg`
    margin: 16px 8px 32px 8px;
    box-shadow: 0px 2px 10px 0px #00000033;
    padding: 8px;
    padding-bottom: 12px;
  `}

  .icon-view {
    position: absolute;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: url('/icons/personal/arrow-button.svg') center no-repeat;
    z-index: 1;
    top: 36px;
    right: 8px;
  }
`;

export const BackgroundLinear = styled.div`
  position: absolute;
  height: 38px;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1;
  background: ${props => props.color};
  border-top-right-radius: 8px;
  border-top-left-radius: 8px;

  ${device.down.md`
    height: 72px;
  `}
`;

export const LineGrey = styled.div`
  width: 100%;
  height: ${props => props.height};
  background-color: #ecedef;
`;

export const WarningWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 48px 16px 24px;
  position: relative;

  .close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 24px;
    height: 24px;
    background: url('/icons/x-button.svg') center no-repeat;
  }

  p {
    text-align: center;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;
