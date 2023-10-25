import styled from 'styled-components';

const InputSelectWrapper = styled.div`
  padding: 13px 0px 13px 16px;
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

const IconWrapper = styled.button.attrs({ type: 'button' })`
  border: 0;
  cursor: pointer;
  width: 44px;
  height: 44px;
  background: transparent;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  ${props => props.isDisable && 'cursor: not-allowed;'}
`;

const IconArrow = styled.div`
  pointer-events: none;
  width: 15px;
  height: 15px;

  ${props =>
    props.arrowDown
      ? `background: url('/icons/chevron-down.svg') center center no-repeat;`
      : `background: url('/icons/arrow-right.svg') center center no-repeat;`}
`;

export const InputSelect = props => {
  const { value, handleClick, isDisable, arrowDown } = props;

  return (
    <InputSelectWrapper onClick={handleClick} isDisable={isDisable}>
      <span className="value">{value}</span>

      <IconWrapper isDisable={isDisable}>
        <IconArrow arrowDown={arrowDown} />
      </IconWrapper>
    </InputSelectWrapper>
  );
};
