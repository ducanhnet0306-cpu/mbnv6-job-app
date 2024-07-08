import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const ModalHeader = styled.div`
  display: flex;
  padding: 16px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
  ${device.down.lg`
    padding: 10px 15px;
  `}
  border-bottom: 1px solid var(--cement-lighter);

  h6 {
    width: 100%;
    text-align: center;
    font-weight: bold;
  }
`;

export const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  ${props =>
    props.smaller ? 'width: 28px; height: 28px;' : 'width: 40px; height: 40px;'}
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    font-size: 15px;
    &.icon-arrow-left {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
    &.icon-close {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
  }
  ${props => (props.isReadOnly ? 'pointer-events: none; opacity: 0.15;' : '')}
`;

export const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;
`;

export const BlockDetail = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 16px;
  }
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const MessageWrapper = styled.div`
  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    color: #ffffff;
  }
  span {
    font-weight: 700;
  }
`;

export const WrapperStack = styled(Stack)`
  gap: 24px;
`;
export const WrapperItem = styled(Stack)`
  gap: 16px;
  .content-item {
    > h3 {
      span {
        color: red;
        margin-left: 2px;
      }
    }
  }
`;

export const DescriptionInput = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #212325;
`;

export const StepContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  gap: 36px;
`;

export const StepItem = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${props => (props.active ? '#084ab9' : '#DADCDF')};
  padding: 0px 4px;
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  position: relative;
  cursor: pointer;
  &::before {
    content: '';
    position: absolute;
    z-index: 2;
    width: 30px;
    right: 27px;
    height: 2px;
    background-color: #dadcdf;
  }
  ${({ first }) =>
    first &&
    css`
      &::before {
        content: '';
        position: absolute;
        z-index: 2;
        width: 0px;
        height: 0px;
      }
    `}
`;

export const WrapperButton = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
