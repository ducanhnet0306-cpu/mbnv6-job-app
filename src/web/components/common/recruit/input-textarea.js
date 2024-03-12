import React, { useState } from 'react';
import styled from 'styled-components';
import {
  ErrorSpan,
  InputPlaceholder,
  InputTextSub,
  StyledInput,
  SpecialLabel,
  InputWrapper,
  SatisfiedRequired
} from './style';
import { commonValidations } from '@/utils/validation';
import { Controller } from 'react-hook-form';

const TextAreaWrapper = styled(StyledInput)`
  textarea {
    padding: 14px 0px 0px 16px;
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
    margin-top: 8px;
  }
`;

const DescriptionNote = styled.ul`
  position: absolute;
  top: 24px;
  left: 40px;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #b1b3b5;
  margin-top: 16px;
  transition: all 0s;
  pointer-events: none;
  ${props => (props.focused ? 'display: none;' : '')}
  ${props => (props.isHidden ? 'display: none;' : '')}
`;

export const InputArea = props => {
  const { item, errors, control, watch, hasReviewError } = props;

  const [focused, setFocused] = useState(false);

  const onFocus = () => setFocused(true);
  const onBlur = () => setFocused(false);

  return (
    <div>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <Controller
        name={item.name}
        control={control}
        defaultValue=""
        rules={commonValidations(item)}
        render={({ field }) => (
          <InputWrapper>
            <TextAreaWrapper isArea={true} focused={focused}>
              <InputPlaceholder isShow={focused || field.value.length > 0}>
                {item.label} {item.is_required && <span>*</span>}
              </InputPlaceholder>

              <DescriptionNote focused={focused} isHidden={field.value != ''}>
                {item.moreDescs?.map((desc, index) => (
                  <li key={index}>{desc}</li>
                ))}
              </DescriptionNote>

              <InputTextSub
                error={!!errors[item.name]}
                focused={focused}
                hasReviewError={hasReviewError}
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
              />
            </TextAreaWrapper>

            {!watch(item.name) && item.satisfiedRequired && (
              <SatisfiedRequired />
            )}
          </InputWrapper>
        )}
      />

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
    </div>
  );
};
