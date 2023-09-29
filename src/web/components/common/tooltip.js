import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useState } from 'react';

const TooltipWrapper = styled.div`
  display: inline-block;
  position: relative;
  width: 100%;
`;

const TooltipContent = styled.div`
  position: absolute;
  border-radius: 2px;
  left: 0;
  padding: 6px;
  color: var(--state-white);
  background: var(--cement-darker);
  font-family: Arial;
  font-size: 12px;
  font-weight: 400;
  line-height: 14px;
  z-index: 100;
  display: flex;
  align-items: center;

  span {
    text-align: center;
  }

  &::before {
    content: ' ';
    left: 20px;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
  }

  &.top {
    top: calc(30px * -1);

    &::before {
      top: 100%;
      border-top-color: var(--cement-darker);
    }
  }

  &.right {
    left: calc(100% + 30px);
    top: 50%;
    transform: translateX(0) translateY(-50%);

    &::before {
      left: calc(9px * -1);
      top: 50%;
      transform: translateX(0) translateY(-50%);
      border-right-color: var(--cement-darker);
    }
  }

  &.bottom {
    bottom: calc(30px * -1);

    &::before {
      bottom: 100%;
      border-bottom-color: var(--cement-darker);
    }
  }

  &.left {
    left: auto;
    right: calc(100% + 30px);
    top: 50%;
    transform: translateX(0) translateY(-50%);

    &::before {
      left: auto;
      right: calc(9px * -2);
      top: 50%;
      transform: translateX(0) translateY(-50%);
      border-left-color: var(--cement-darker);
    }
  }
`;

const CloseIcon = styled.button`
  margin-left: 8px;
  background: url('/icons/close-white.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const Tooltip = ({ direction, title, children }) => {
  const [active, setActive] = useState(title?.length > 0 || false);

  const hideTip = () => {
    setActive(false);
  };

  return (
    <TooltipWrapper>
      {children}
      {active && (
        <TooltipContent className={direction}>
          <span>{title}</span>
          <CloseIcon onClick={hideTip} />
        </TooltipContent>
      )}
    </TooltipWrapper>
  );
};

Tooltip.propTypes = {
  /** top, left, right or botom. */
  direction: PropTypes.string,
  title: PropTypes.string
};

Tooltip.defaultProps = {
  direction: 'bottom'
};

export { Tooltip };
export default Tooltip;
