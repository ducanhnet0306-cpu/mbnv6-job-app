import styled, { css } from 'styled-components';

const InputCheck = styled.input`
  cursor: pointer;
  position: relative;
  width: 40px;
  height: 20px;
  background: #b1b3b5;
  appearance: none;
  -web-kit-appearance: none;
  outline: none;
  border-radius: 20px;
  transition: 0.3s;

  &:checked {
    ${props =>
      props.$isAutoApply
        ? css`
            background: #078959;
          `
        : css`
            background: var(--default);
          `};
  }
  &:checked {
    ${props => props?.bgColor && `background: ${props.bgColor};`};
  }

  &:before {
    position: absolute;
    content: '';
    width: 16px;
    height: 16px;
    top: 2px;
    left: 2px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 1px 0px 3px rgba(0, 0, 0, 0.19);
    -webkit-transition: 0.3s;
    transition: 0.3s;
  }

  &:checked::before {
    left: unset;
    right: 2px;
  }

  &[aria-disabled='true'] {
    cursor: text;
    opacity: 0.5;
  }
`;

const Switch = props => {
  return (
    <InputCheck
      $isSmall={props.$isSmall}
      type="checkbox"
      $isAutoApply={props.$isAutoApply || false}
      {...props}
      aria-disabled={props?.isDisable || false}
      bgColor={props?.bgColor || ''}
    />
  );
};

Switch.defaultProps = {
  checked: false
};

export { Switch };
export default Switch;
