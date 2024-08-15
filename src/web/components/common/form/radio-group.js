import styled, { css } from 'styled-components';
import PropTypes from 'prop-types';

const RadioWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000;
`;

const OptionWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #212325;
  cursor: pointer;
  width: fit-content;

  ${props =>
    props.disabled &&
    css`
      color: #b1b3b5;
      cursor: not-allowed;
    `}
`;

const StyledRadio = styled.input.attrs({ type: 'radio' })`
  width: 20px;
  height: 20px;
  border: solid 1px;
  border-radius: 50%;
  border-color: ${props => (props.checked ? 'var(--default)' : '#dadcdf')};
  display: grid;
  place-content: center;
  cursor: pointer;

  &:checked:before {
    content: '';
    width: 12px;
    height: 12px;
    background: var(--default);
    border-radius: 50%;
  }
`;

const RadioGroup = ({ label, value, keyOfValue, onChange, options }) => {
  return (
    <RadioWrapper>
      <Label>{label}</Label>

      {options?.map(option => (
        <OptionWrapper
          disabled={option.disabled}
          key={option[keyOfValue]}
          onClick={() => {
            if (!option.disabled) {
              onChange(option[keyOfValue]);
            }
          }}
        >
          <StyledRadio
            type="radio"
            readOnly
            checked={option[keyOfValue] === value}
            disabled={option.disabled}
          />

          <span>{option.name}</span>
          {option.extra}
        </OptionWrapper>
      ))}
    </RadioWrapper>
  );
};

RadioGroup.propTypes = {
  /** `key` dùng để map giá trị của radio. Vd option = `{id: 1, name: 'abc'}` -> `keyOfValue` = `id`.
   * @default 'id'
   */
  keyOfValue: PropTypes.string,
  options: PropTypes.array,
  value: PropTypes.any,
  onChange: PropTypes.func,
  label: PropTypes.string
};

RadioGroup.defaultProps = {
  keyOfValue: 'id',
  options: [],
  label: ''
};

export { RadioGroup };

export default RadioGroup;
