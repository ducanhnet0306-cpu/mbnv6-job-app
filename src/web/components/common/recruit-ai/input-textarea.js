import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  ErrorSpan,
  InputPlaceholder,
  InputTextSub,
  StyledInput,
  SpecialLabel,
  InputWrapper,
  SatisfiedRequired,
  WrapperCloseButton
} from './style';
import { commonValidations } from '@/utils/validation';
import { Controller } from 'react-hook-form';
import { Constant } from '@/resources';
import { getErrorsInputGroup } from '@/utils/common';
import { device } from '@/styles/break-points';

const DisableStyled = `
    cursor: not-allowed;
    background: #f4f3f6;
`;

const TextAreaWrapper = styled(StyledInput)`
  textarea {
    padding: ${props =>
      props?.isLabel ? '0px 0px 0px 16px' : '14px 0px 0px 16px'};
    display: block;
    min-width: 0px;
    width: 100%;
    border: 0px;
    background: transparent;
    font-family: Arial;
    resize: none;
    font-size: 14px;
    color: #000;
    font-weight: 400;
    line-height: 150%;
    margin-top: ${props => (props.isLabel ? '17px' : '8px')};
    ${props => props?.customHeightArea && `height: 87%;`}
    &:disabled {
      ${DisableStyled}
    }
  }

  ${props => props.disabled && `${DisableStyled}`}
  .content-close {
    height: auto;
    top: 10px;
  }
`;

const WrapDescription = styled.div`
  position: absolute;
  top: ${props => (props.nonTitle ? '25px' : '10px')};
  left: 30px;
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: #b1b3b5;
  transition: all 0s;
  pointer-events: none;
  ${props => (props.focused ? 'display: none;' : '')}
  ${props => (props.isHidden ? 'display: none;' : '')}
  >ul {
    padding-left: 20px;
  }

  ${device.down.md`
     font-size: 12px;
  `}
`;
const DescriptionNote = styled.ul`
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  transition: all 0s;
  ${device.down.md`
     font-size: 12px;
  `}
`;

export const InputArea = props => {
  const {
    item,
    errors,
    control,
    watch,
    hasReviewError,
    getValues,
    clearErrors,
    trigger,
    setValue,
    customHeightArea
  } = props;
  const [showField, setShowField] = useState(true);
  const itemWithGroup = item?.name?.split('.');

  useEffect(() => {
    if (item.depend_on) {
      if (item.depend_on.field === Constant.dataSources.has_experience) {
        const hasExperienceValue = getValues('has_experience');
        if (typeof hasExperienceValue === 'string') {
          setShowField(false);
        } else {
          setShowField(!hasExperienceValue);
        }
      }
    }
  }, [item, getValues('has_experience')]);

  const [focused, setFocused] = useState(false);

  const onFocus = () => setFocused(true);
  const onBlur = () => setFocused(false);

  const RenderErrorGroup = () => {
    const fieldError = getErrorsInputGroup(errors, itemWithGroup);
    return <ErrorSpan>{fieldError?.message}</ErrorSpan>;
  };

  const onChange = e => {
    setValue(item.name, e.target.value);
    clearErrors(item.name);
    trigger(item.name);
  };

  const getDisabled = value => {
    let disabled = false;
    if (
      (item?.disabledWhenHasValue && value) ||
      (item?.disabledWhenHasValue && item?.valueEmpty)
    ) {
      disabled = true;
    }
    return disabled;
  };

  const onClose = () => {
    setValue(item.name, '');
  };

  return (
    <>
      {showField ? (
        <div>
          {item.specialLabel && (
            <SpecialLabel>
              {item.specialLabel}
              {item.specialLabel && item.show_required_special && (
                <span className="required"> * </span>
              )}
            </SpecialLabel>
          )}

          <Controller
            name={item.name}
            control={control}
            defaultValue=""
            rules={commonValidations(item)}
            render={({ field }) => (
              <InputWrapper>
                <TextAreaWrapper
                  isArea={true}
                  focused={focused}
                  isLabel={!!item.label}
                  customHeightArea={customHeightArea && customHeightArea}
                  disabled={getDisabled(field.value)}
                >
                  <InputPlaceholder isShow={focused || field.value.length > 0}>
                    {item?.show_required_special ? '' : item.label}
                    {item.is_required &&
                      Object.hasOwn(item, 'label') &&
                      !item?.show_required_special &&
                      item.show_required && <span>*</span>}
                  </InputPlaceholder>

                  <WrapDescription
                    focused={focused}
                    isHidden={field.value != ''}
                    nonTitle={item.moreDescs?.title ? '' : 'nonTitle'}
                  >
                    {item.moreDescs?.title && (
                      <span>{item.moreDescs?.title}</span>
                    )}

                    <DescriptionNote>
                      {item.moreDescs?.items?.map((desc, index) => (
                        <li key={index}>{desc}</li>
                      ))}
                    </DescriptionNote>
                  </WrapDescription>

                  <InputTextSub
                    error={!!errors[item.name]}
                    focused={focused}
                    hasReviewError={hasReviewError}
                    hiddenLength={item?.hidden_length}
                  >
                    {field.value.length}/{item.max_length}
                  </InputTextSub>

                  <textarea
                    {...field}
                    className="mb-scroll-y"
                    maxLength={item.max_length}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    aria-invalid={!!errors[item.name]}
                    rows={4}
                    onChange={e => onChange(e)}
                    disabled={getDisabled(field.value)}
                  />

                  {item?.icon_close &&
                    watch(item.name) != '' &&
                    !getDisabled(field.value) && (
                      <WrapperCloseButton className="content-close">
                        <div className="button-close" onClick={onClose}>
                          <img
                            src="/icons/24/x-button.svg"
                            alt="close"
                            width={24}
                            height={24}
                          />
                        </div>
                      </WrapperCloseButton>
                    )}
                </TextAreaWrapper>

                {!watch(item.name) && item.satisfiedRequired && (
                  <SatisfiedRequired />
                )}
              </InputWrapper>
            )}
          />

          {itemWithGroup?.length > 0 ? (
            <RenderErrorGroup />
          ) : (
            <>
              {errors[item.name] && (
                <ErrorSpan>{errors[item.name].message}</ErrorSpan>
              )}
            </>
          )}
        </div>
      ) : (
        ''
      )}
    </>
  );
};
