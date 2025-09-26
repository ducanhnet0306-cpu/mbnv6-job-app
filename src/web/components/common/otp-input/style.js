import styled, { css } from 'styled-components';

export const OTPContainer = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  input[type='number'] {
    -moz-appearance: textfield;
  }
  input[type='number']::-webkit-inner-spin-button,
  input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    /* margin: 0; */
  }

  ${props =>
    props.error &&
    css`
      input {
        border: solid 1px #bf1d28;
      }
    `}
`;

export const StyledOTPInput = styled.input`
  outline: 0 !important;
  user-select: none !important;
  width: 40px;
  height: 40px;
  font-weight: bold !important;
  border-radius: 5px;
  border: solid 1px #dddde3;
  border-radius: 4px;
  color: #b1b3b5;
  line-height: 50px;
  text-align: center;
  font-size: 24px;
  color: #212325;
  margin: 0;
  font-size: 16px;
  line-height: 24px;

  &::placeholder {
    color: #b1b3b5;
  }
`;
export const OTPCountdown = styled.div`
  display: flex;
  align-items: center;
  span {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
  }
  p {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }
  button {
    color: #0b74e5;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    background-color: transparent;
    border: none;
  }
`;
