import { useEffect, useState } from 'react';
import { validationsPostings } from '@/utils/validation';
import { Input } from '@/components/posting/block/block-item/input/style';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const InputWrapper = styled.div`
  width: calc(100% - 4px);
  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    margin-bottom: 34px !important;
    opacity: 1 !important;
  }
  height: 51px;
  border: 1px solid #dadcdf;
  border-radius: 3px;
  position: relative;
  transition: all 0.2s;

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

const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 13px;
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

const InputTextSub = styled.span`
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

export const InputText = props => {
  const { item, register, errors, setValue, watch } = props;

  const [focused, setFocused] = useState(false);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    setInputValue(watch(item.name));
  }, [watch(item.name)]);

  const onFocus = () => {
    setFocused(true);
    setValue(item.name, inputValue);
  };

  const onBlur = () => {
    setFocused(false);
    setValue(item.name, inputValue);
  };

  const onChangeText = value => {
    setValue(item.name, value, { shouldValidate: true });
    setInputValue(value);
  };

  return (
    <>
      <InputWrapper
        focused={focused}
        aria-invalid={!!errors[item.name]}
        id={item.name}
      >
        <InputPlaceholder
          isShow={inputValue != '' || focused}
          focused={focused}
          isDisable={false}
          error={!!errors[item.name]}
        >
          {item.label}
          {item.is_required && <span> * </span>}
        </InputPlaceholder>
        <InputTextSub focused={focused} error={!!errors[item.name]}>
          {inputValue?.length}/{item.max_length}
        </InputTextSub>
        <Input
          value={inputValue}
          {...register(item.name, {
            onChange: e => onChangeText(e.target.value)
          })}
          onBlur={onBlur}
          onFocus={onFocus}
          maxLength={item.max_length}
          hidden={item.is_hidden}
          aria-invalid={item.is_required ? !!errors[item.name] : false}
        />
      </InputWrapper>
    </>
  );
};
