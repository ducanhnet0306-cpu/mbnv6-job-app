import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { validationsPostings } from 'utils/validation';

import {
  DescriptionField,
  ErrorSpan,
  InputPlaceholder,
  InputTextSub,
  InputWrapper
} from './style';
import { device } from '@/styles/break-points';

const NoteWrapper = styled.div`
  border-radius: 8px;
  background-color: var(--rug-lightest);
  padding: 20px 20px;
  margin-top: 20px;
  p {
    text-align: inherit;
    padding: 0px;
    color: var(--rug-default);
    font-size: 14px;
    white-space: pre-wrap;
  }
  ul {
    list-style-type: '- ';
    padding-left: 8px;
    li {
      font-size: 14px;
      color: var(--cement-darker);
    }
  }
`;

const TextAreaWrapper = styled(InputWrapper)`
  height: 160px;
  border-radius: 3px;
  textarea {
    padding: 0px 9px 13px 13px;
    display: block;
    min-width: 0px;
    width: 100%;
    height: calc(100% - 25px);
    border: 0px;
    background: transparent;
    resize: none;
    font-family: Arial;
    line-height: 21px;
    margin-top: 25px;
    font-size: 14px;
    font-weight: 400;
  }
`;

const PlaceHolderText = styled.p`
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #212325;
  ${props => (props.focused ? 'color: #52ABF4; font-size: 12px;' : '')}
  color: ${props =>
    props.error && props.isShow
      ? '#C8152B'
      : props.isShow
      ? '#B1B3B5'
      : '#212325'};
`;

const DescriptionNote = styled.div`
  position: absolute;
  margin-top: 42px;
  left: 13px;
  font-weight: 400;
  font-size: 14px;
  line-height: 4px;
  color: #b1b3b5;
  transition: all 0s;
  pointer-events: none;
  ${props => (props.focused ? 'display: none;' : '')};
  ${props => (props.isHidden ? 'display: none;' : '')};
  white-space: break-spaces;
  text-align: justify;
  span {
    line-height: 17px;
  }
  > ul {
    position: relative;
    font-size: 14px;
    font-weight: 400;
    left: 25px;
    line-height: 11px;
    ${device.down.lg`
  line-height: 10px;
    `}
  }
`;

export const InputTextArea = props => {
  const { item, register, errors, record, setValue, isEdit, setRecord } = props;

  const [descriptionValue, setDescriptionValue] = useState(
    record[item.name] ?? ''
  );
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (record[item.name]) {
      setValue(item.name, record[item.name], { shouldValidate: true });
    }
  }, []);

  const onFocus = () => setFocused(true);

  const onBlur = () => {
    setFocused(false);
    let temp = { ...record };
    temp[item.name] = descriptionValue;
    setRecord(temp);
  };

  const onChangeText = value => {
    setDescriptionValue(value);
    setValue(item.name, value, { shouldValidate: true });
  };

  return (
    <>
      {item?.description && (
        <DescriptionField>{item.description}</DescriptionField>
      )}
      <TextAreaWrapper
        focused={focused}
        aria-invalid={!!errors[item.name]}
        isArea={true}
      >
        <InputPlaceholder
          isShow={descriptionValue != '' || focused}
          error={!!errors[item.name]}
          focused={focused}
        >
          {descriptionValue == '' ? (
            <PlaceHolderText focused={focused} error={!!errors[item.name]}>
              {item.label} {item.is_required && <span>*</span>}
            </PlaceHolderText>
          ) : (
            <>
              {item.label} {item.is_required && <span>*</span>}
            </>
          )}
        </InputPlaceholder>

        {item?.suggest && !descriptionValue && (
          <DescriptionNote
            focused={focused}
            isHidden={descriptionValue != ''}
            dangerouslySetInnerHTML={{ __html: item?.suggest }}
          />
        )}

        <InputTextSub error={!!errors[item.name]} focused={focused}>
          {descriptionValue.length}/{item.max_length}
        </InputTextSub>
        <textarea
          className="mb-scroll-y"
          {...register(item.name, {
            ...validationsPostings(item, descriptionValue),
            onChange: e => onChangeText(e.target.value)
          })}
          value={descriptionValue}
          maxLength={item.max_length}
          onFocus={onFocus}
          onBlur={onBlur}
          aria-invalid={!!errors[item.name]}
          readOnly={isEdit ? !item.is_editable : false}
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </TextAreaWrapper>
      {item.tooltip != '' && (
        <NoteWrapper>
          <p dangerouslySetInnerHTML={{ __html: item.tooltip }} />
        </NoteWrapper>
      )}
    </>
  );
};
