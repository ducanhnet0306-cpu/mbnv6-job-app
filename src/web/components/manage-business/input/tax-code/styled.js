import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const WrapperTaxInput = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 8px;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: ${props => (props.width ? `${props.width}` : '')};
  ${device.down.lg`
   width: 100%;

  `}
`;

export const StyledInput = styled.div`
  width: 100%;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  background: #fff;
  transition: all 0.2s;
  position: relative;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    background: #f4f3f6;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props => (props.error ? 'border-color: #C8152B;' : '')}

  ${props => props?.customHeightArea && `height: ${props?.customHeightArea}px`}
`;

export const InputPlaceholder = styled.div`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 14px;
      background: transparent;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;background:#f4f3f6;' : ''}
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
  width: calc(100% - 25px);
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
  .required {
    color: #bf1d28;
  }
`;

export const Input = styled.input`
  padding: 16px 9px 0px 16px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  border-radius: 4px;
  background-color: #fff;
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

export const ContentOrg = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  gap: 12px;
  padding: 12px 16px;
`;

export const ContentOrgTop = styled.div`
  display: grid;
  grid-template-columns: auto 80px;
  gap: 12px;

  .left-content {
    display: flex;
    flex-direction: row;

    gap: 13px;
    img {
      width: 64px;
      height: 64px;
    }
  }
  .right-button {
    height: 32px;
    padding: 0px 12px;
    color: var(--default);
    font-size: 14px;
    font-weight: 700;
    background-color: var(--state-white);
    border-radius: 4px;
    border: 1px solid var(--default);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: ${props => (props.disable ? 'not-allowed' : 'pointer')};
  }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  line-height: 18px;

  .label {
    font-size: 14px;
    font-weight: 700;
    text-overflow: ellipsis;
    overflow: hidden;

    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
  .description {
    font-size: 12px;
    text-overflow: ellipsis;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    font-weight: 400;
    &.sub {
      color: var(--gray70);
    }
  }
`;

export const IndustryContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  .item {
    border-radius: 4px;
    padding: 4px 8px;
    background-color: #f4f3f6;
    font-size: 12px;
    font-weight: 400;
  }
`;

export const WrapperCloseButton = styled.div`
  display: flex;
  justify-content: center;
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  align-items: center;
  z-index: 1;
  padding: 0 8px;
  cursor: text;
  .button-close {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &[aria-disabled='true'] {
      cursor: not-allowed;
    }
  }
  &[aria-disabled='true'] {
    cursor: not-allowed;
  }
`;

export const UnLinkBusiness = styled.div`
  font-size: 12px;
  line-height: 18px;
  font-weight: 400;
  margin-top: 4px;
  > span {
    cursor: pointer;
    color: var(--default);
    text-decoration: underline;
  }
`;
