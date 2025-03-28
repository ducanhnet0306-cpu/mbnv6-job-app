import styled, { css } from 'styled-components';
import PropTypes from 'prop-types';
import { device, size } from '@/styles/break-points';

const largeCss = css`
  height: 40px;
  padding: 8px 16px;
  font-size: 15px;
  line-height: 22.5px;

  img {
    width: 24px;
    height: 24px;
  }
`;

const mediumCss = css`
  height: 32px;
  padding: 6px 12px;
  font-size: 14px;
  line-height: 21px;

  img {
    width: 20px;
    height: 20px;
  }
`;

const smallCss = css`
  height: 24px;
  padding: 3px 8px;
  font-size: 12px;
  line-height: 18px;
  border-radius: 6px;
  gap: 4px;

  img {
    width: 16px;
    height: 16px;
  }
`;

const StyledButton = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  outline: none;
  border-radius: 8px;
  font-weight: 700;
  width: 100%;
  border: 1px solid var(--cement-light);
  box-sizing: border-box;
  white-space: nowrap;

  ${props => {
    switch (props.desktopSize) {
      case 'large':
        return largeCss;
      case 'medium':
        return mediumCss;
      case 'small':
        return smallCss;
    }
  }}

  @media (max-width: ${size.lg}px) {
    ${props => {
      switch (props.mobileSize) {
        case 'large':
          return largeCss;
        case 'medium':
          return mediumCss;
        case 'small':
          return smallCss;
      }
    }}
  }

  &.button-spinner {
    position: relative;
  }

  &.button-spinner * {
    visibility: hidden;
  }

  &.button-spinner::after {
    visibility: visible;
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    margin-right: 8px;
    border: 4px solid transparent;
    border-top-color: #ffffff;
    border-radius: 50%;
    animation: button-spinner-rotate 1s ease infinite;
  }

  @keyframes button-spinner-rotate {
    from {
      transform: rotate(0turn);
    }

    to {
      transform: rotate(1turn);
    }
  }

  /* ${device.down.lg`
    height: 32px;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    padding: 6px 12px;

    img {
      width: 16.67px;
      height: 16.67px;
    }
  `} */
`;

const OutlineButton = styled(StyledButton)`
  background-color: var(--state-white);
  color: var(--default);
  border: solid 1px var(--default);
  &:hover {
    background-color: var(--cement-lightest);
  }
  &:disabled {
    background-color: var(--cement-lighter) !important;
    border: none;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const OutlineGrayButton = styled(StyledButton)`
  background-color: var(--state-white);
  color: #212325;
  border: solid 1px #212325;
  &:hover {
    background-color: var(--cement-lightest);
  }
  &:disabled {
    background-color: var(--cement-lighter) !important;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const DefaultButton = styled(StyledButton)`
  background-color: var(--gray30);
  color: #212325;
  border: none;

  &:disabled {
    border: none;
    background-color: var(--lighter);
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const SolidGreenButton = styled(StyledButton)`
  background-color: var(--green-default);
  color: var(--state-white);

  &:hover {
    background-color: #23a95db3;
  }

  &:disabled {
    border: none;
    color: #00000026;
    background-color: #0000001f;
    cursor: not-allowed;
  }
`;

const disableSolidBlueCss = css`
  opacity: 0.4;
  background-color: #0671ca;
  cursor: not-allowed;
`;

const SolidBlueButton = styled(StyledButton)`
  background-color: var(--default);
  color: var(--state-white);

  &:hover:not(:disabled) {
    background-color: #043c9a;
    box-shadow: 0px 1px 2px 1px #00000029;
  }

  ${props => props.disabled && disableSolidBlueCss}
`;

const GhostButton = styled(StyledButton)`
  color: #000;
  border: none;
  background-color: var(--state-white);
`;

const SolidAquaButton = styled(StyledButton)`
  color: var(--default);
  border: none;
  background-color: #dcf4fd;
`;

const GhostButtonBlueColor = styled(StyledButton)`
  color: var(--default);
  border: none;
  background-color: var(--state-white);
`;

const RoundedButton = styled(StyledButton)`
  border-radius: 50% !important;
  width: 40px !important;
`;

const BlueRoundedButton = styled(RoundedButton)`
  border-color: var(--default) !important;
  background-color: #fff;
`;

const SolidDarkerButton = styled(StyledButton)`
  background-color: #02296a;
  color: #fff;
  &:disabled {
    background-color: var(--cement-lighter) !important;
    border: none;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const OutlineDarkerButton = styled(StyledButton)`
  background-color: var(--state-white);
  color: #02296a;
  border: solid 1px #02296a;
  &:hover {
    background-color: var(--cement-lightest);
  }
  &:disabled {
    background-color: var(--cement-lighter) !important;
    border: none;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const OutlineGreenButton = styled(StyledButton)`
  background-color: #effff4;
  color: #078959;
  border: 1px solid #078959 !important;
  &:hover {
    background-color: var(--cement-lightest);
  }
  &:disabled {
    background-color: var(--cement-lighter) !important;
    border: none;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

export const ButtonVariant = {
  default: 'default',
  outline: 'outline',
  solidGreen: 'solidGreen',
  solidBlue: 'solidBlue',
  ghost: 'ghost',
  solidAqua: 'solidAqua',
  ghostBlueColor: 'ghostBlueColor',
  outlineGray: 'outlineGray',
  rounded: 'rounded',
  blueRounded: 'blueRounded',
  solidDarker: 'solidDarker',
  outlineDarker: 'outlineDarker',
  outlineGreen: 'outlineGreen'
};

const Buttons = {
  [ButtonVariant.default]: DefaultButton,
  [ButtonVariant.outline]: OutlineButton,
  [ButtonVariant.solidGreen]: SolidGreenButton,
  [ButtonVariant.solidBlue]: SolidBlueButton,
  [ButtonVariant.ghost]: GhostButton,
  [ButtonVariant.solidAqua]: SolidAquaButton,
  [ButtonVariant.ghostBlueColor]: GhostButtonBlueColor,
  [ButtonVariant.outlineGray]: OutlineGrayButton,
  [ButtonVariant.rounded]: RoundedButton,
  [ButtonVariant.blueRounded]: BlueRoundedButton,
  [ButtonVariant.solidDarker]: SolidDarkerButton,
  [ButtonVariant.outlineDarker]: OutlineDarkerButton,
  [ButtonVariant.outlineGreen]: OutlineGreenButton
};

export const Button = props => {
  const { spinner, variant, disabled, size, style } = props;
  const className = props.className + (spinner ? ' button-spinner' : '');
  const RenderButton = Buttons[variant];

  return (
    <RenderButton
      style={style}
      className={className}
      {...props}
      disabled={spinner || disabled}
      size={size}
    >
      {props.children}
    </RenderButton>
  );
};

const disableButton = css`
  background-color: var(--bg-disabled);
  color: var(--text-disabled);
  cursor: not-allowed;
`;

export const ViewMoreButton = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: var(--blue-lightest);
  color: var(--default);

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  ${props => props.disabled && disableButton};
`;

Button.propTypes = {
  variant: PropTypes.string,
  spinner: PropTypes.bool,
  disabled: PropTypes.bool,
  desktopSize: PropTypes.string,
  mobileSize: PropTypes.string,
  onClick: PropTypes.func,
  /** JSX style. */
  style: PropTypes.object,
  className: PropTypes.string
};

Button.defaultProps = {
  variant: 'default',
  spinner: false,
  disabled: false,
  desktopSize: 'large',
  mobileSize: 'large',
  type: 'button'
};
