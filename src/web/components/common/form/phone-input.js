import PropTypes from 'prop-types';
import InputText from './input-text';

const propTypes = {
  onChange: PropTypes.func,
  onEnter: PropTypes.func
};

const defaultProps = {
  onChange: () => void 0,
  onEnter: () => void 0,
  label: 'Số điện thoại'
};

const onlyNumeric = /^[0-9]+$/;

const PhoneInput = props => {
  const { disabled, onEnter, errors, label, name, value } = props;

  const onChange = v => {
    if (v == '' || onlyNumeric.test(v)) {
      props.onChange(v);
    }
  };

  const onKeyDown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onEnter(e);
    }
  };

  return (
    <InputText
      inputValue={value}
      setInputValue={onChange}
      onKeyDown={onKeyDown}
      disabled={disabled}
      maxLength={10}
      errors={errors}
      item={{ label, name }}
    />
  );
};

PhoneInput.propTypes = propTypes;
PhoneInput.defaultProps = defaultProps;

export { PhoneInput };
export default PhoneInput;
