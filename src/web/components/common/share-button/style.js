import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ShareButtonWrapper = styled.div`
  position: relative;
  ${device.up.lg`
    top: 0;
    right: 0;
  `}
`;

export const ShareMethodWrapper = styled.div`
  margin-top: 8px;
  position: absolute;
  right: 0;
  box-shadow: 0px 1px 8px 0px #00000029;
  border-radius: 8px;
  background-color: #fff;
  z-index: 200;
  width: max-content;
  display: ${props => (props.show ? 'block' : 'none')};

  ${device.up.lg`
    top: 40px;
    right: -16px;
  `}

  ${device.down.lg`
    position: fixed;
    bottom: 0;
    border-radius: 16px 16px 0 0;
    left: 0;
    width: 100%;
  `}
`;

export const ShareMethodList = styled.div`
  display: flex;
  padding: 16px 24px;
  flex-direction: column;
  gap: 8px;
`;

export const ShareMethodHeader = styled.div`
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  border-bottom: solid 1px #ecedef;

  h3 {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #000;
  }

  ${device.up.lg`
    display: none;
  `}
`;

export const ShareMethodItem = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  cursor: pointer;

  > img {
    width: 40px;
    height: 40px;
  }

  > span {
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
    color: #000;
    white-space: nowrap;
  }
`;

export const CopyAlertContent = styled.div`
  position: absolute;
  margin-top: 8px;
  bottom: -33px;
  right: 17px;
  width: 177px;
  height: 25px;
  background-color: #454749;
  border-radius: 2px;
  padding: 6px;
  font-size: 12px;
  font-weight: 400;
  line-height: 14px;
  color: #fff;
  text-align: center;
  display: ${props => (props.show ? 'block' : 'none')};
  ${device.down.lg`
   right: 8px;
  `}
  ${props => {
    if (props.scrollOver) {
      return device.down.md(
        `
           top: -40px;
        `
      );
    }
  }}
`;

export const BackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 199;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  display: none;

  &.open {
    display: block;
    opacity: 0.3;
  }

  animation: fadeIn 1s;

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 0.3;
    }
  }
`;

export const ButtonClose = styled.button`
  background: url('/icons/x-button.svg') no-repeat center;
  width: 24px;
  height: 24px;
`;
