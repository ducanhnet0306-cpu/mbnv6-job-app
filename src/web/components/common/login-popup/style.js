import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import { numberOnly } from '@/utils/common';
import { useEffect, useRef, useState } from 'react';
import { validationPassword } from '@/utils/validations/validation-password';
import { validationPhone } from '@/utils/validations/validation-phone';
import PropTypes from 'prop-types';
import { Input } from '../form';
import { useAppContext } from '@/context';

export const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;

const resourceIconForm = {
  eye: staticUrl + '/icons/eye.svg',
  eyeClose: staticUrl + '/icons/eye-close.svg'
};

const InputGroupItem = styled.div`
  position: relative;
  margin-top: 24px;

  input {
    font-size: 14px;
    height: 40px !important;
  }

  ${device.down.md`
    margin-top: 16px;
    input { font-size: 16px; }
  `}
`;

const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.$show
      ? css`
          left: 0;
          top: 3px;
          padding: 1px 6px;
          border-radius: 4px;
          background: #fff;
          line-height: 12px;
          font-size: 12px;
          color: #b1b3b5;
          ${props.disabled ? 'cursor: not-allowed;' : ''}
        `
      : css`
          left: 0;
          top: 22px;
          font-size: 14px;
          line-height: 21px;
        `}
  ${props => (props.$focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: #c8152b;
  }
  &.disable {
    color: rgba(0, 0, 0, 0.15);
    span {
      color: rgba(0, 0, 0, 0.15);
    }
  }
`;

const LabelError = styled.span`
  color: var(--state-negative);
  font-size: 12px;
  line-height: 18px;
  display: flex;
  align-items: center;
  padding: 4px 0 0;
  ${props => (props.floatLeft ? 'float: left;' : '')}
  &:empty {
    display: none;
  }
`;

const InputWithIconStyled = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  input {
    margin-bottom: 0px;
  }
`;

const InputWithIconLeftStyled = styled(InputWithIconStyled)`
  input {
    padding-left: 36px;
  }
  span {
    left: 0;
  }
`;

const InputWithIconRightStyled = styled(InputWithIconStyled)`
  input {
    padding-right: 36px;
  }
  span {
    right: 0;
    top: ${props => props.top || 'unset'};
    ${props => props?.height && `height: ${props.height};`}
  }
`;

const InputWithIcon = props => {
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
    }
  };
  return <>{show()}</>;
};

const InputIconStyled = styled.span`
  display: flex;
  width: 36px;
  height: 100%;
  align-items: center;
  justify-content: center;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 16px;
  position: absolute;
  cursor: pointer;
  ${props => (props.url ? `background-image: url(${props.url});` : '')}

  &.r2 {
    right: 36px;
  }
  &.l2 {
    left: 36px;
  }
  ${props => (props?.visible ? null : `display: none;`)}
`;

const InputIcon = props => {
  return (
    <InputIconStyled {...props} url={resourceIconForm[props.$iconStyle]} />
  );
};

InputIcon.propTypes = {
  visible: PropTypes.bool,
  $iconStyle: PropTypes.string
};

InputIcon.defaultProps = {
  visible: true,
  $iconStyle: ''
};

export const InputPhoneItem = props => {
  const {
    register,
    getValues,
    setValue,
    setFocus,
    errors,
    autoFill,
    trigger,
    validationCustom = null,
    placeholder = 'Số điện thoại'
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [focused, setFocused] = useState(false);
  const [validation, setValidation] = useState(validationPhone);
  const field = 'phone';

  const clearPhone = () => {
    setValue(field, '');
    setFocus(field);
  };

  const getPhone = () => getValues(field);

  const showPlaceholder = () => {
    return autoFill || focused || !!getPhone();
  };

  useEffect(() => {
    try {
      if (!isMobile) {
        setFocus(field);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (validationCustom) {
      setValidation(validationCustom);
    } else {
      setValidation(validationPhone);
    }
  }, [validationCustom]);

  return (
    <InputGroupItem>
      <InputPlaceholder
        $show={showPlaceholder()}
        $focused={focused}
        error={!!errors.phone}
      >
        {placeholder} <span>*</span>
      </InputPlaceholder>
      <InputWithIcon iconPosition="right">
        <Input
          {...register(field, {
            ...validation,
            onChange: e => setValue(field, numberOnly(e.target.value))
          })}
          type="tel"
          id={field}
          name={field}
          maxLength="10"
          aria-invalid={!!errors.phone}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            if (getValues(field)) {
              trigger(field);
            }
          }}
          autoComplete="off"
        />
        <InputIcon
          $iconStyle="clear"
          onClick={clearPhone}
          visible={!!getPhone()}
        />
      </InputWithIcon>
      {errors.phone && <LabelError>{errors.phone.message}</LabelError>}
    </InputGroupItem>
  );
};

export const InputPasswordItem = props => {
  const { register, setValue, errors, autoFill, trigger, watch } = props;
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const field = props.field ?? 'password';
  const label = props.label ?? 'Mật khẩu';
  const error = errors[field];
  const value = watch(field, '');
  const inputRef = useRef(null);

  // Merge register ref với local ref để truy cập DOM element
  const { ref: registerRef, ...registerRest } = register(
    field,
    validationPassword
  );

  const showPlaceholder = () => {
    return autoFill || focused || !!value;
  };

  const pendingToggle = useRef(false);

  const handleTogglePassword = () => {
    // Đọc giá trị từ DOM (browser autofill ghi trực tiếp vào DOM)
    // và sync vào react-hook-form state trước khi re-render
    if (inputRef.current) {
      const domValue = inputRef.current.value;
      if (domValue && !value && setValue) {
        // Sync giá trị DOM vào form state TRƯỚC
        setValue(field, domValue, { shouldDirty: true });
        // Đánh dấu chờ toggle — sẽ thực hiện ở useEffect sau khi state đã cập nhật
        pendingToggle.current = true;
        return;
      }
    }
    setShowPassword(prev => !prev);
  };

  // Sau khi setValue cập nhật xong (value thay đổi), thực hiện toggle
  useEffect(() => {
    if (pendingToggle.current && value) {
      pendingToggle.current = false;
      setShowPassword(prev => !prev);
    }
  }, [value]);

  // Keep cursor at the end when toggling password visibility
  useEffect(() => {
    if (inputRef.current && document.activeElement === inputRef.current) {
      setTimeout(() => {
        if (inputRef.current) {
          const len = inputRef.current.value.length;
          inputRef.current.setSelectionRange(len, len);
        }
      }, 0);
    }
  }, [showPassword]);

  return (
    <InputGroupItem>
      <InputPlaceholder
        $show={showPlaceholder()}
        $focused={focused}
        error={!!error}
      >
        {label} <span>*</span>
      </InputPlaceholder>
      <InputWithIcon iconPosition="right">
        <Input
          {...registerRest}
          ref={e => {
            registerRef(e);
            inputRef.current = e;
          }}
          type={showPassword ? 'text' : 'password'}
          id={field}
          name={field}
          maxLength="50"
          aria-invalid={!!errors.password}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            if (value) {
              trigger(field);
            }
          }}
          autoComplete="current-password"
          error={!!error}
        />
        <InputIcon
          $iconStyle={showPassword ? 'eye' : 'eyeClose'}
          onMouseDown={e => e.preventDefault()}
          onClick={handleTogglePassword}
          visible={true}
        />
      </InputWithIcon>
      {error && <LabelError>{error.message}</LabelError>}
    </InputGroupItem>
  );
};

const RoleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;

const RoleLabel = styled.div`
  color: #000;
  font-size: 14px;
  line-height: 21px;
  > span {
    color: #bf1d28;
    font-size: 12px;
    font-weight: 600;
    line-height: 18px;
  }
`;

const RoleOptions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

const selectedColor = 'rgba(8, 74, 185, 1)';
const borderColor = 'rgba(218, 220, 223, 1)';
const errorColor = '#BF1D28';

const RoleOption = styled.div`
  border-radius: 100px;
  border: 1px solid;
  border-color: ${props =>
    props.errors
      ? `${errorColor}`
      : props.active
      ? `${selectedColor}`
      : ` ${borderColor}`};
  background: #fff;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 8px 16px 8px 8px;
  gap: 4px;
  cursor: pointer;
  .icon {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid;
    border-radius: 50%;
    border-color: ${props =>
      props.active ? `${selectedColor}` : ` ${borderColor}`};

    background-color: #ffff;
    .active {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: ${selectedColor};
    }
  }
  .label {
    font-size: 14px;
    line-height: 21px;
    color: #000000;
    ${device.down.lg`
         font-size: 13px;
      `}
  }
`;

export const InputCheckboxItem = ({
  register,
  getValues,
  setValue,
  errors,
  roleOptions = [],
  fieldName = 'role',
  label = 'Bạn là:',
  validation = {}
}) => {
  useEffect(() => {
    register(fieldName, validation);
  }, [register, fieldName, validation]);

  const handleRoleClick = async roleId => {
    setValue(fieldName, roleId, {
      shouldValidate: true,
      shouldDirty: true
    });
  };

  return (
    <RoleWrapper>
      <RoleLabel>
        {label} <span>*</span>
      </RoleLabel>

      <RoleOptions>
        {roleOptions.map(role => {
          const active = getValues(fieldName) === role.id;
          return (
            <RoleOption
              key={role.id}
              onClick={() => handleRoleClick(role.id)}
              active={active}
              errors={errors?.[fieldName]}
            >
              <div className="icon">
                {active && <span className="active"></span>}
              </div>
              <div className="label">{role.name}</div>
            </RoleOption>
          );
        })}
      </RoleOptions>

      {errors?.[fieldName] && (
        <LabelError>{errors[fieldName]?.message}</LabelError>
      )}
    </RoleWrapper>
  );
};

const TitleWrapper = styled.div`
  color: var(--rug-darkest);
  display: flex;
  width: 100%;
  padding: 16px;
  justify-content: space-between;
  h6 {
    font-size: 14px;
    color: var(--cement-darkest);
    font-weight: bold;
    line-height: 24px;
  }

  ${device.down.md`
    h6 {
      font-size: 18px;
    }
    padding: 12px;
  `}
`;

const ArrowBack = styled.button`
  background: url('/icons/arrow-left.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 20px;
  height: 20px;
`;

const Close = styled.button`
  background: url('/icons/24/x-button.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

const BorderLine = styled.div`
  background: var(--cement-lighter);
  height: 1px;
  width: 100%;

  ${device.up.md`
    display: none;
  `}
`;

const HeaderWrapper = styled.div`
  ${device.up.lg`
    display: none;
  `}
`;

export const ModalHeader = ({ label, clickBack, className, onClose }) => {
  return (
    <HeaderWrapper>
      <TitleWrapper>
        {clickBack ? (
          <ArrowBack onClick={clickBack} />
        ) : (
          <div style={{ width: '24px', height: '24px' }}></div>
        )}
        <h6>{label}</h6>
        {onClose ? (
          <Close onClick={onClose} />
        ) : (
          <div style={{ width: '24px', height: '24px' }}></div>
        )}
      </TitleWrapper>
      <BorderLine />
    </HeaderWrapper>
  );
};

export const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px;
  width: 100%;

  ${device.down.lg`
    padding: 0 16px 16px;
  `}
`;

export const LoginHeader = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    font-size: 15px;
    line-height: 24px;
  }
  .subtitle {
    font-weight: 600;
    font-size: 20px;
    line-height: 30px;
  }
  > img {
    position: absolute;
    top: 0;
    right: 0;
    cursor: pointer;
  }

  ${device.down.lg`
      display: none;
    `}
`;

export const FooterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.up.lg`
    display: none;
  `}
`;

export const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    font-size: 14px;
    line-height: 21px;

    a {
      color: #0671ca;
    }
  }
`;

export const LogoWrapper = styled.div`
  display: flex;
  gap: 46px;
  align-items: center;
  justify-content: center;

  > img {
    cursor: pointer;
  }

  .mbn {
    width: 80px;
    height: 12px;
  }

  .vln {
    width: 70px;
    height: 12px;
  }

  .mogi {
    width: 40px;
    height: 12px;
  }

  ${device.down.lg`
    .mbn {
      width: 93px;
      height: 16px;
    }

    .vln {
      width: 93px;
      height: 16px;
    }

    .mogi {
      width: 48px;
      height: 16px;
    }
  `}
`;
