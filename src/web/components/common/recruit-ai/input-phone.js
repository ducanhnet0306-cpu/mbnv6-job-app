import React, { useEffect, useState } from 'react';
import {
  ErrorSpan,
  Input,
  InputPlaceholder,
  StyledInput,
  SpecialLabel,
  SatisfiedRequired
} from './style';
import { validationsPhone } from '@/utils/validation';
import PropTypes from 'prop-types';
import { Controller, useWatch } from 'react-hook-form';
import { useAppContext } from '@/context';
import { numberOnly } from '@/utils/common';
import { Constant } from '@/resources';
import styled, { css } from 'styled-components';

const propTypes = {
  item: PropTypes.object,
  /** `react-hook-form` errors. */
  errors: PropTypes.object,
  maxLength: PropTypes.number,
  disabled: PropTypes.bool,
  onKeyDown: PropTypes.func,
  /** Case không muốn hiển thị `*` cho trường required.
   * @default true
   */
  showRequired: PropTypes.bool
};

const defaultProps = {
  item: { label: '', name: 'input' },
  errors: {},
  showRequired: true
};

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
`;

const WrapperVerified = css`
  position: absolute;
  right: 10px;
  top: 10px;
  border-radius: 4px;
  padding: 6px 12px;
  border-radius: 8px;
`;

const ButtonVerified = styled.button`
  ${WrapperVerified}
  color: #212325;
  cursor: ${props => (props.disabled ? 'none' : 'pointer')};
  z-index: 1;
  opacity: ${props => (props.disabled ? 0.5 : 1)};
  background-color: ${props =>
    props.value ? '#F2F2F2' : 'rgba(0, 0, 0, 0.1)'};
`;

const Verified = styled.span`
  ${WrapperVerified}
  color: #212325;
  font-size: 10px;
  font-weight: 400;
  line-height: 15px;
  color: #fff;
  background-color: #078959;
  cursor: text;
`;

const AboutPhoneNumber = styled.div`
  background-color: #f4f3f6;
  border-radius: 4px;
  padding: 8px 16px;
  p {
    font-size: 13px;
  }
`;

const ViewDetail = styled.span`
  cursor: pointer;
  color: #084ab9;
  text-decoration: underline;
`;
const InputPhone = props => {
  const {
    item,
    errors,
    onKeyDown,
    showRequired,
    control,
    watch,
    setValue,
    onOpenDetail,
    onCheckPhone,
    disableButton,
    verified,
    setVerified,
    hasJobseeker,
    clearErrors,
    trigger
  } = props;

  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();

  const [focused, setFocused] = useState(false);

  const [showCV, setShowCV] = useState(false);

  const valueForm = useWatch({ name: item.name, control });

  const showPlaceholder = value => value !== '' || focused;

  useEffect(() => {
    if (item.name === Constant.posting.phone && self?.phone) {
      setValue(item.name, numberOnly(self.phone));
      setVerified(true);
    }
    if (jobseeker && verified) {
      setShowCV(true);
    }
  }, [self, valueForm, jobseeker, verified, item.name, setValue, setVerified]);

  const getDisabled = value => {
    let disabled = false;
    if (verified) {
      disabled = true;
    }
    return disabled;
  };

  const regexPhone = phone => {
    const regex = /^0\d{9}$/;
    return regex.test(phone);
  };

  const onChangePhone = value => {
    setValue(item.name, numberOnly(value));
    clearErrors(item.name);
    trigger(item.name);
  };

  return (
    <div>
      {item.specialLabel && <SpecialLabel>{item.specialLabel} </SpecialLabel>}

      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={validationsPhone()}
        render={({ field }) => (
          <InputWrapper>
            <StyledInput
              focused={focused}
              aria-invalid={!!errors[item.name]}
              id={item.name}
            >
              <InputPlaceholder
                isShow={showPlaceholder(field.value)}
                focused={focused}
              >
                {verified
                  ? 'Xác thực số điện thoại thành công'
                  : showPlaceholder(field.value)
                  ? item.placeholder || item.label
                  : item.label}

                {item.is_required && !verified && (
                  <span className="required">*</span>
                )}
                {showRequired}
              </InputPlaceholder>
              <Input
                {...field}
                onBlur={() => setFocused(false)}
                onFocus={() => setFocused(true)}
                maxLength={item.max_length}
                disabled={getDisabled(field.value)}
                onKeyDown={onKeyDown}
                name={item.name}
                onChange={e => onChangePhone(e.target.value)}
              />
              {verified ? (
                <Verified verified>Đã xác thực</Verified>
              ) : (
                <ButtonVerified
                  disabled={!regexPhone(field.value) || disableButton}
                  onClick={onCheckPhone}
                >
                  Lấy mã xác thực
                </ButtonVerified>
              )}
            </StyledInput>

            {!watch(item.name) && item.satisfiedRequired && (
              <SatisfiedRequired />
            )}

            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}

            {hasJobseeker ? (
              <></>
            ) : (
              <>
                {showCV && (
                  <AboutPhoneNumber>
                    <p>
                      Số điện thoại này đã có hồ sơ trước đó bạn có thể xem lại
                      hồ sơ cũ{' '}
                      <ViewDetail onClick={onOpenDetail}>tại đây</ViewDetail>
                    </p>
                    <p>Hoặc có thể bỏ qua để tiếp tục tạo hồ sơ mới</p>
                  </AboutPhoneNumber>
                )}
              </>
            )}
          </InputWrapper>
        )}
      />
    </div>
  );
};

InputPhone.propTypes = propTypes;
InputPhone.defaultProps = defaultProps;

export { InputPhone };
