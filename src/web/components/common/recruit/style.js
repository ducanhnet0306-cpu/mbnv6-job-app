import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

//---------Input--------------
export const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 16px;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    margin-bottom: 34px !important;
    opacity: 1 !important;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => props.isDisable && 'cursor: not-allowed;'}
  ${props => props.isDisable && 'background: #F4F3F6;'}
    ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props =>
    props.error ? 'border-color: #C8152B; margin-bottom: 34px !important;' : ''}
`;

export const InputNumberWrapper = styled.div`
  width: 100%;
  margin-bottom: 16px;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    margin-bottom: 34px !important;
    opacity: 1 !important;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => props.isDisable && 'cursor: not-allowed;'}
  ${props => props.isDisable && 'background: #F4F3F6;'}
    ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props =>
    props.error ? 'border-color: #C8152B; margin-bottom: 34px !important;' : ''}

    .input {
    padding: 16px 9px 0px 16px;
    display: block;
    min-width: 0px;
    width: 100%;
    height: 100%;
    border: 0px;
    background-color: transparent;
    padding-right: 40px;
    text-overflow: ellipsis;
    &:disabled {
      color: #000;
      cursor: not-allowed;
      background-color: #f4f3f6;
    }
    ${device.down.lg`
    font-size: 14px;
  `}
  }
`;

export const InputPlaceholder = styled.div`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 14px;
      background: none;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;' : ''}
  `
      : `
    left: 0;
    top: 25px;
    font-size: 14px;
  `}
  transform: translate(16px, -12px);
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
    color: red;
    margin-left: 2px;
  }
  &.disabled {
    color: #212325;
  }

  .verified {
    padding: 4px;
    margin-left: 4px;
    background-color: #078959;
    color: var(--state-white);
    border-radius: 4px;
    white-space: nowrap;
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
  }
`;

export const Input = styled.input`
  padding: 16px 9px 0px 16px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background-color: transparent;
  padding-right: 40px;
  text-overflow: ellipsis;
  &:disabled {
    color: #000;
    cursor: not-allowed;
    background-color: #f4f3f6;
  }
  ${device.down.lg`
    font-size: 14px;
  `}
`;

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

//---------Input item--------------
export const InputItemWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: ${props => (props.error ? '0px' : '16px')};
`;

const InputItemDetailWrapper = styled.div`
  width: fit-content;
  padding: 4px 16px 4px 16px;
  border-radius: 16px;
  background: #f4f3f6;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  pointer-events: ${props => (props.disable ? 'none' : 'all')};

  ${props =>
    !props.isMobile &&
    `  &:hover {
    background: #edf8fc;
    color: #084ab9;
  }`}

  &.active {
    background: #edf8fc;
    color: #084ab9;
  }
`;

export const Title = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 8px;
  }

  .required {
    color: #bf1d28;
  }
`;

export const InputItemDetail = props => {
  const { item, handleClick, active, disable, isMobile } = props;

  return (
    <InputItemDetailWrapper
      className={active && 'active'}
      onClick={handleClick}
      disable={disable}
      isMobile={isMobile}
    >
      {item.name}
    </InputItemDetailWrapper>
  );
};

//-------------------------------------------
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

export const SpecialLabel = styled.div`
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

const TooltipWrapper = styled.div`
  background-color: #000000;
  padding: 4.5px 8px;
  border-radius: 4px;
`;

const TooltipContent = styled.div`
  span {
    font-size: 14px;
    line-height: 21px;
    color: #ffffff;
  }
`;

export const Tooltip = ({ title }) => {
  return (
    <TooltipWrapper>
      <TooltipContent>
        <span>{title}</span>
      </TooltipContent>
    </TooltipWrapper>
  );
};
