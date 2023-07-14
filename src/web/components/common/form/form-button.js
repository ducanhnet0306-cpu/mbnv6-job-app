import styled from 'styled-components';
import PropTypes from 'prop-types';

const ButtonStyled = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  outline: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 400;
  width: 100%;
  height: 48px;
  border: 1px solid var(--cement-light);
  box-sizing: border-box;
  span {
    margin-left: 14px;
    margin-right: 14px;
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
`;

const ButtonOutline = styled(ButtonStyled)`
  background-color: var(--state-white);
  border: 1px solid var(--cement-light);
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

const ButtonDefault = styled(ButtonStyled)`
  background-color: var(--default);
  border: 1px solid var(--default);
  font-weight: 700;
  color: var(--state-white);
  &:hover {
    background-color: var(--dark);
    border-color: var(--dark);
  }
  &:disabled {
    border: none;
    background-color: var(--lighter);
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const ButtonPrimary = styled(ButtonStyled)`
  background-color: var(--rug-default);
  border: 1px solid var(--rug-default);
  font-weight: 700;
  color: var(--state-white);
  &:hover {
    background-color: var(--rug-dark);
  }
  &:disabled {
    border: none;
    background-color: var(--rug-lighter) !important;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const ButtonPrimaryOutline = styled(ButtonStyled)`
  background-color: var(--state-white);
  border: 1px solid var(--rug-default);
  color: var(--rug-default);
  &:hover {
    background-color: var(--cement-lightest);
  }
  &:disabled {
    border: none;
    background-color: var(--state-white) !important;
    color: var(--rug-lighter) !important;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const ButtonYellow = styled(ButtonStyled)`
  background-color: var(--solid-yellow);
  border: 1px solid var(--solid-yellow);
  font-weight: 700;
  color: var(--state-white);
  &:hover {
    background-color: #dea343;
  }
  &:disabled {
    border: none;
    background-color: var(--cement-lighter) !important;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const ButtonPurple = styled(ButtonStyled)`
  background-color: var(--solid-purple);
  border: 1px solid var(--solid-purple);
  font-weight: 700;
  color: var(--state-white);
  &:hover {
    background-color: #7576cc;
  }
  &:disabled {
    border: none;
    background-color: var(--cement-lighter) !important;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`;

const ButtonPlan = styled(ButtonStyled)`
  flex-direction: column;
  &:hover {
    opacity: 0.8;
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const ButtonPlanLighter = styled(ButtonStyled)`
  background-color: var(--rug-lightest);
  font-weight: 700;
  color: var(--rug-default);
  border: none;
  &:disabled {
    border: none;
    background-color: var(--cement-lighter) !important;
    cursor: not-allowed;
    img {
      opacity: 0.5;
    }
  }
`

const ButtonDisable = styled(ButtonStyled)`
  background: #DADCDF;
  color: var(--state-white);
  display: block;
`

const ButtonPlanBasic = styled(ButtonPlan)`
  background-color: var(--rug-default);
  border: 1px solid var(--rug-default);
  font-weight: 700;
  color: var(--state-white);
`;
const ButtonPlanBronze = styled(ButtonPlan)`
  background-color: var(--rug-default);
  border: 1px solid var(--rug-default);
  color: #ffffff;
`;
const ButtonPlanSilver = styled(ButtonPlan)`
  background-color: #8384E3;
  border: 1px solid #8384E3;
  color: #ffffff;
`;
const ButtonPlanGold = styled(ButtonPlan)`
  background-color: #F7B64B;
  border: 1px solid #F7B64B;
  color: #ffffff;
`;

export const Button = (props) => {
  const show = () => {
    const colorStyle = props.colorStyle;
    const spinner = props.spinner;
    switch (colorStyle) {
      case 'primary':
        return (
          <ButtonPrimary className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPrimary>
        );

      case 'outline':
        return (
          <ButtonOutline className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonOutline>
        );

      case 'primary-outline':
        return (
          <ButtonPrimaryOutline
            className={spinner ? 'button-spinner' : ''}
            {...props}
            disabled={spinner || props.disabled}
          >
            {props.children}
          </ButtonPrimaryOutline>
        );

      case 'yellow':
        return (
          <ButtonYellow className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonYellow>
        );

      case 'purple':
        return (
          <ButtonPurple className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPurple>
        );

      case 'plan-basic':
        return (
          <ButtonPlanBasic className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPlanBasic>
        );
      case 'plan-2':
        return (
          <ButtonPlanBronze className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPlanBronze>
        );
      case 'plan-3':
        return (
          <ButtonPlanSilver className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPlanSilver>
        );
      case 'plan-4':
        return (
          <ButtonPlanGold className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPlanGold>
        );
      case 'plan-5':
        return (
          <ButtonPlanLighter className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonPlanLighter>
        );
      case 'disable-button':
        return (
          <ButtonDisable className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonDisable>
        );
      default:
        return (
          <ButtonDefault className={spinner ? 'button-spinner' : ''} {...props} disabled={spinner || props.disabled}>
            {props.children}
          </ButtonDefault>
        );
    }
  };

  return <>{show()}</>;
};

Button.propTypes = {
  colorStyle: PropTypes.string,
  spinner: PropTypes.bool,
  disabled: PropTypes.bool,
};

Button.defaultProps = {
  colorStyle: '',
  spinner: false,
  disabled: false,
};
