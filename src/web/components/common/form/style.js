import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

//---------Title--------------
export const Title = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  padding-bottom: ${props => (props.isPadding ? '16px;' : '5px;')};
`;

//---------Input option--------------
//BEGIN
export const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 16px;
  cursor: pointer;
  height: 51px;
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;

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
`;

export const InputPlaceholder = styled.span`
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
    color: red;
    margin-left: 2px;
  }
  &.disable {
    color: #212325;
  }
`;

const InputSelectWrapper = styled.div`
  padding: 13px 0px 13px 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  border: 0px;
  cursor: pointer;

  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    width: 100%;
    margin-top: 16px;
    line-height: 21px;
    ${props => props.isDisable && 'color: #212325;'}
  }
  ${props => props.isDisable && 'pointer-events: none;'}
`;

const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  width: 44px;
  height: 44px;
  background: transparent;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    pointer-events: none;
    width: 15px;
    height: 15px;
    background: url('/icons/arrow-right.svg') center center no-repeat;
  }

  ${props => props.isDisable && 'cursor: not-allowed;'}
`;

export const InputSelect = props => {
  const { value, handleClick, isDisable } = props;

  return (
    <>
      <InputSelectWrapper onClick={handleClick} isDisable={isDisable}>
        <span className="value">{value}</span>

        <IconWrapper isDisable={isDisable}>
          <span className="icon"></span>
        </IconWrapper>
      </InputSelectWrapper>
    </>
  );
};
//END

//---------Input item--------------
//BEGIN
export const InputItemWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: 16px;
`;

const InputItemDetail = styled.div`
  width: fit-content;
  padding: 4px 16px 4px 16px;
  border-radius: 16px;
  background: #f4f3f6;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;

  &:hover {
    background: #edf8fc;
    color: #084ab9;
  }

  &.active {
    background: #edf8fc;
    color: #084ab9;
  }
`;

export const Input = props => {
  const { item, handleClick, active } = props;

  return (
    <>
      <InputItemDetail
        className={active && 'active'}
        onClick={handleClick}
        key={item.id}
      >
        {item.name}
      </InputItemDetail>
    </>
  );
};
//END

//---------Checkbox item--------------
//BEGIN
export const CheckboxItem = styled.li`
  cursor: pointer;
  font-size: 16px;
  line-height: 22px;
  background: url('/icons/radio-uncheck.svg') left center no-repeat;

  &.active {
    background: url('/icons/radio-check.svg') left center no-repeat;
  }

  span {
    margin-left: 25px;
    font-size: 14px;
    line-height: 21px;
  }
`;
//END

//---------Input text--------------
export const InputTextWrapper = styled.div`
  /* width: 100%;
  height: ${props => (props.isArea ? '140px' : '51px')};
  position: relative;
  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    margin-bottom: 34px !important;
    opacity: 1 !important;
  }
  margin-top: 16px;
  border: 1px solid #dadcdf;
  border-radius: 8px;
  transition: all 0.2s;

  ${props => (props.focused ? 'border-color: #5CB3FF;' : '')}

  .input-number {
    padding: 13px 9px 13px 13px;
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
    border: 1px solid rgba(0, 0, 0, 0.05);
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }
  .text-disable {
    padding: 13px 9px 13px 13px;
    display: block;
    min-width: 0px;
    width: 100%;
    height: 100%;
    border: 0px;
    background-color: transparent;
    padding-right: 40px;
    text-overflow: ellipsis;
    color: #b1b3b5;
    font-size: 14px;
  } */
  width: 100%;
  margin-bottom: 16px;
  cursor: pointer;
  height: ${props => (props.isArea ? '140px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;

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
`;

export const InputTextPlaceholder = styled.div`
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
  ${props => (props.error ? 'color: #C8152B;' : '')}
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
  &.disable {
    color: #212325;
  }
`;

export const InputTypeText = styled.input`
  padding: 16px 9px 0px 16px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background-color: transparent;
  padding-right: 40px;
  text-overflow: ellipsis;
  &.disable {
    color: #b1b3b5;
  }
  ${device.down.lg`
    font-size: 14px;
  `}
`;

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;
