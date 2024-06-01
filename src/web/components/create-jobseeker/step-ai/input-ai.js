import { commonValidations } from '@/utils/validation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import styled from 'styled-components';

const ContentAI = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 8px;
  h3.label {
    font-size: 14px;
    font-weight: 700;

    line-height: 21px;
  }
  .required {
    color: #bf1d28;
  }
  .content {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }
`;

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
`;

const StyledInput = styled.div`
  width: 100%;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: ${props => (props.focused ? '4px' : '0')};
  position: relative;
  background: #fff;
  transition: all 0.2s;
  position: relative;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    background: #f4f3f6;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props => (props.error ? 'border-color: #C8152B;' : '')}
`;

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

const InputTextSub = styled.span`
  position: absolute;
  right: 20px;
  top: 0;
  padding: 0 10px;
  background: #fff;
  border-radius: 4px;
  font-size: 12px;
  color: #b1b3b5;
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
  ${props => (props.focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
`;

const ShowData = styled.div`
  display: flex;
  flex-direction: column;
`;

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;
const fieldAI = {
  id: 10,
  specialLabel: 'Mô tả ngắn gọn',
  label: 'mô tả ngắn gọn',
  input_type: 'textarea',
  is_required: true,
  name: 'ai_data',
  max_length: 2000,
  is_max_length: true,
  show_required_special: true
};

const ViewDataAI = ({
  value,
  editInfo,
  label,
  getValuesForm,
  setValuesForm,
  hasExperience,
  setAllowNext
}) => {
  const [focused, setFocused] = useState(false);
  const refAbout = useRef(null);
  const experiences = getValuesForm('experiences');

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    trigger,

    formState: { errors }
  } = useForm({
    mode: 'onBlur',
    shouldFocusError: true,
    defaultValues: {
      ai_data: value
    }
  });

  const onFocus = () => setFocused(true);

  const onBlur = async () => {
    setFocused(false);
    setAllowNext(false);
    const isValid = await trigger('ai_data');
    if (isValid) {
      setAllowNext(true);
      setNewValuesForm();
    }
  };

  const setNewValuesForm = () => {
    const newValueAI = getValues('ai_data');
    if (hasExperience) {
      const newValues = experiences.map(item => {
        let description = item.description;
        description = newValueAI;
        return { ...item, description };
      });
      setValuesForm('experiences', newValues);
    } else {
      setValuesForm('skills', newValueAI);
    }
  };

  return (
    <ContentAI>
      <h3 className="label">
        {label}
        <span className="required"> * </span>
      </h3>
      {editInfo ? (
        <InputWrapper>
          {/* {!focused && <TextDisplay label="" value={valueAbout} />} */}
          <Controller
            name={fieldAI.name}
            control={control}
            defaultValue={value}
            rules={commonValidations(fieldAI)}
            render={({ field }) => (
              <TextAreaWrapper isArea={true} focused={focused}>
                {focused && (
                  <InputTextSub
                    error={!!errors[fieldAI.name]}
                    focused={focused}
                  >
                    {field.value.length}/{fieldAI.max_length}
                  </InputTextSub>
                )}

                <textarea
                  {...field}
                  className="mb-scroll-y"
                  maxLength={fieldAI.max_length}
                  ref={refAbout}
                  onBlur={onBlur}
                  onFocus={onFocus}
                  aria-invalid={!!errors[fieldAI.name]}
                  rows={4}
                />
              </TextAreaWrapper>
            )}
          />
          {errors[fieldAI.name] && (
            <ErrorSpan>{errors[fieldAI.name].message}</ErrorSpan>
          )}
        </InputWrapper>
      ) : (
        <ShowData>
          <span className="content">{value}</span>
        </ShowData>
      )}
    </ContentAI>
  );
};
export default ViewDataAI;
