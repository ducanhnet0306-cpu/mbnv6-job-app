import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';

export const Input = styled.input`
  width: 100%;
  height: 40px;
  box-sizing: border-box;
  outline: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;

  &::placeholder {
    color: #b1b3b5;
    font-size: inherit;
  }

  &:disabled {
    color: #b1b3b5;
    background-color: var(--cement-lightest);
    cursor: not-allowed;
  }
  &:read-only {
    background-color: var(--cement-lightest);
    cursor: not-allowed;
  }
  &:focus {
    border: 1px solid var(--rug-light);
  }
  border: 1px solid #dddde3;
  &[aria-invalid='true'],
  &[aria-valid='false'] {
    border: 1px solid var(--state-negative);
  }
  &::-ms-reveal,
  &::-ms-clear,
  &::-webkit-reveal-button,
  &::-webkit-clear-button {
    display: none;
  }

  ${props =>
    props.error &&
    `
    border: 1px solid var(--state-negative);
  `}
  ${device.down.lg`
    font-size: 14px;
  `}
`;

const InputWithIconStyled = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  input {
    margin-bottom: 0px;
  }
  span {
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
const InputWithIconLeftStyled = styled(InputWithIconStyled)`
  input {
    padding-left: 36px;
  }
  span {
    left: 8px;
  }
`;
const InputWithIconRightStyled = styled(InputWithIconStyled)`
  input {
    padding-right: 36px;
  }
  span {
    right: 8px;
  }
`;
const InputWithIconDoubleLeftStyled = styled(InputWithIconStyled)`
  input {
    padding-left: 64px;
  }
  span {
    left: 8px;
  }
`;
const InputWithIconDoubleRightStyled = styled(InputWithIconStyled)`
  input {
    padding-right: 64px;
  }
  span {
    right: 8px;
  }
`;
const InputWithIconTripleLeftStyled = styled(InputWithIconStyled)`
  input {
    padding-left: 182px;
  }
  span {
    left: 8px;
  }
`;
const InputWithIconTripleRightStyled = styled(InputWithIconStyled)`
  input {
    padding-right: 182px;
  }
  span {
    right: 8px;
  }
`;

export const InputWithIcon = props => {
  const show = () => {
    switch (props.iconPosition) {
      case 'left':
        return (
          <InputWithIconLeftStyled {...props}>
            {props.children}
          </InputWithIconLeftStyled>
        );
      case 'right':
        return (
          <InputWithIconRightStyled {...props}>
            {props.children}
          </InputWithIconRightStyled>
        );
      case 'double-left':
        return (
          <InputWithIconDoubleLeftStyled {...props}>
            {props.children}
          </InputWithIconDoubleLeftStyled>
        );
      case 'double-right':
        return (
          <InputWithIconDoubleRightStyled {...props}>
            {props.children}
          </InputWithIconDoubleRightStyled>
        );
      case 'triple-left':
        return (
          <InputWithIconTripleLeftStyled {...props}>
            {props.children}
          </InputWithIconTripleLeftStyled>
        );
      case 'triple-right':
        return (
          <InputWithIconTripleRightStyled {...props}>
            {props.children}
          </InputWithIconTripleRightStyled>
        );
    }
  };
  return <>{show()}</>;
};

const InputIconStyled = styled.button`
  min-width: 16px;
  min-height: 16px;
  display: block;
  margin-left: 2px;
  margin-right: 2px;
  outline: none;
  background-color: transparent;
  border: none;
  align-items: center;
  font-size: 14px;
  display: flex;
  background-repeat: no-repeat;
  background-size: 16px;
`;

const InputIconSearchStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.search});
`;
const InputIconEditStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.edit});
`;
const InputIconClearStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.clear});
`;
const InputIconEyeStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.eye});
`;
const InputIconEyeHideStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.eyeHide});
`;
const InputIconVerifiedStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.verified});
`;
const InputIconUnVerifiedStyled = styled(InputIconStyled)`
  background-image: url(${Resources.icon.form?.unverified});
`;
const InputIconTextSuccessStyled = styled(InputIconStyled)`
  font-weight: 700;
  color: var(--state-positive);
  width: 106px;
  margin-left: 4px;
  margin-right: 4px;
`;
const InputIconTextDangerStyled = styled(InputIconStyled)`
  font-weight: 700;
  color: var(--state-negative);
  width: 106px;
  margin-left: 4px;
  margin-right: 4px;
`;

const InputIconArrowDown = styled(InputIconStyled)`
  background-image: url('${Resources.icon.form?.select}');
  background-size: 16px 12px;
`;

export const InputIcon = props => {
  const show = () => {
    switch (props.$iconStyle) {
      case 'search':
        return <InputIconSearchStyled type="button" {...props} />;
      case 'edit':
        return <InputIconEditStyled type="button" {...props} />;
      case 'clear':
        return <InputIconClearStyled type="button" {...props} />;
      case 'eye':
        return <InputIconEyeStyled type="button" {...props} />;
      case 'eye-hide':
        return <InputIconEyeHideStyled type="button" {...props} />;
      case 'verified':
        return <InputIconVerifiedStyled type="button" {...props} />;
      case 'unverified':
        return <InputIconUnVerifiedStyled type="button" {...props} />;
      case 'text-success':
        return <InputIconTextSuccessStyled type="button" {...props} />;
      case 'text-danger':
        return <InputIconTextDangerStyled type="button" {...props} />;
      case 'arrow-down':
        return <InputIconArrowDown type="button" {...props} />;
      default:
        return <InputIconStyled type="button" {...props} />;
    }
  };
  return <>{props.visible && show()}</>;
};

InputIcon.propTypes = {
  visible: PropTypes.bool,
  $iconStyle: PropTypes.string
};

InputIcon.defaultProps = {
  visible: true,
  $iconStyle: ''
};
