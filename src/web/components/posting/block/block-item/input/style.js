import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

export const TextValue = styled.span`
  position: absolute;
  top: 66%;
  left: 13px;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #212325;
  transform: translateY(-50%);
  pointer-events: none;
`;

export const InputWrapper = styled.div`
  width: ${props =>
    props.widthItem == '50'
      ? 'calc(50% - 4px); margin-right: 4px;'
      : props.widthItem == '25'
      ? '25%'
      : 'calc(100% - 4px)'};
  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    margin-bottom: 34px !important;
    opacity: 1 !important;
  }
  ${props =>
    props.isCurrency ? 'margin-bottom: 40px;' : 'margin-bottom: 24px;'}
  height: ${props => (props.isArea ? '140px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 3px;
  position: relative;
  transition: all 0.2s;
  &:last-child {
    ${props =>
      props.isCurrency ? 'margin-bottom: 24px;' : 'margin-bottom: 0;'}
  }
  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props =>
    props.error ? 'border-color: #C8152B; margin-bottom: 20px !important;' : ''}
  .input-number {
    padding: 30px 9px 13px 13px;
    display: block;
    min-width: 0px;
    width: 100%;
    height: 100%;
    border: 0px;
    background: transparent;
    cursor: text;
    ${device.down.lg`
      font-size: 14px;
    `}
  }
  &.disable {
    cursor: not-allowed;
    background-color: rgb(244, 243, 246);
    border: 1px solid rgba(0, 0, 0, 0.05);
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }
  ${props =>
    props.fullWidth &&
    css`
      ${device.down.lg`
       width: 100%;
    `}
    `}
  ${props =>
    props.description &&
    css`
      margin-top: 16px;
    `}

    ${device.down.lg`
      width: 100%;
    `}
`;

export const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 12px;
      background: #fff;
      font-size: 12px;
      color: #B1B3B5;
        font-weight: 700;
    ${props.isDisable ? 'cursor: not-allowed;' : ''}
  `
      : `
    left: 0;
    top: 26px;
    font-size: 14px;
     font-weight: 400;
  `}
  ${props => (props.focused ? 'color: #52ABF4;' : '')}
  color: ${props =>
    props.error && props.isShow
      ? '#C8152B'
      : props.isShow
      ? '#B1B3B5'
      : '#212325'};
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: #c8152b;
  }
  &.disable {
    background-color: transparent;
    color: rgba(33, 35, 37, 1);
  }
`;

export const InputTextSub = styled.span`
  position: absolute;
  right: 20px;
  top: 0;
  padding: 0 10px;
  background: #fff;
  font-size: 12px;
  color: #b1b3b5;
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  ${props => (props.focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
`;

export const Input = styled.input`
  padding: 30px 9px 13px 13px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background-color: transparent;
  padding-right: 40px;
  &.disable {
    color: rgba(0, 0, 0, 0.15) #212325;
  }
  ${device.down.lg`
    font-size: 14px;
  `}

  &.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }
`;

export const InputSelectWrapper = styled.div`
  padding: 30px 0 13px 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background: transparent;
  cursor: pointer;
  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    width: calc(100% - 44px);
    color: #212325;
  }
  small {
    background: #e6f7f0;
    border-radius: 10px;
    padding: 0 8px;
    color: #078959;
    font-size: 12px;
    margin-left: 16px;
  }
  ${props => (props.isDisable ? 'cursor: not-allowed;' : '')}
`;

export const IconWrapper = styled.button`
  ${props => (props.isDisable ? 'pointer-events: none; opacity: 0.15;' : '')}
  border: 0;
  cursor: pointer;
  width: 44px;
  height: 44px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    font-size: 15px;
  }
  .icon-arrow-right {
    width: 15px;
    height: 15px;
    background: url('/icons/arrow-right.svg') center center no-repeat;
  }
  .icon-close {
    width: 15px;
    height: 15px;
    background: url('/icons/x-button-gray.svg') center center no-repeat;
  }
`;

export const MeasureContent = styled.div`
  position: absolute;
  ${props => (props.isDisable ? 'pointer-events: none;' : '')}
  right: ${props => (props.isRight ? '0' : '13px')};
  top: 48%;
  transform: translateY(-50%);
  font-size: 12px;
  color: #454749;
`;

export const DescriptionField = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 12px;
  width: 100%;
`;

const WrapperIconList = styled.div`
  display: flex;
  position: relative;
  top: -8px;
`;

export const InputSelect = ({
  value,
  handler,
  clearData,
  isDisable,
  isError
}) => {
  return (
    <InputSelectWrapper onClick={handler} isDisable={isDisable}>
      <span className="value">{value}</span>

      <WrapperIconList>
        {value == '' ? (
          <IconWrapper
            type="button"
            isDisable={isDisable}
            className={isError ? 'error' : ''}
          >
            <span className="icon-arrow-right"></span>
          </IconWrapper>
        ) : (
          <IconWrapper
            type="button"
            onClick={clearData}
            isDisable={isDisable}
            isError={isError ? 'error' : ''}
          >
            <span className="icon-close"></span>
          </IconWrapper>
        )}
      </WrapperIconList>
    </InputSelectWrapper>
  );
};

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;
