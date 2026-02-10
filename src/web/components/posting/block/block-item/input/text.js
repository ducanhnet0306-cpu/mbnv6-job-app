import { useEffect, useState } from 'react';
import { validationsPostings } from '@/utils/validation';
import {
  Input,
  InputPlaceholder,
  InputTextSub,
  InputWrapper,
  MeasureContent,
  IconWrapper,
  ErrorSpan,
  DescriptionField
} from './style';

export const InputText = props => {
  const {
    item,
    register,
    errors,
    record,
    setRecord,
    setValue,
    isEdit,
    isGroup,
    updateRecord,
    listValue,
    setListValue
  } = props;

  const [focused, setFocused] = useState(false);
  const [inputValue, setInputValue] = useState(record[item.name] ?? '');

  useEffect(() => {
    if (record[item.name]) {
      setValue(item.name, record[item.name], { shouldValidate: true });
    }
  }, []);

  useEffect(() => {
    if (record[item.name]) {
      setInputValue(record[item.name]);
    } else {
      setInputValue('');
    }
  }, [record]);

  const onFocus = () => {
    setFocused(true);
  };

  const onBlur = () => {
    setFocused(false);
    let recordTemp = { ...record };
    recordTemp[item.name] = inputValue;
    setRecord(recordTemp);
  };

  const onChangeText = value => {
    if (isGroup) {
      const fieldGroup = item.name.split('.');
      const list = [...listValue];
      list[fieldGroup[1]] = value;
      setListValue(list);
      updateRecord(fieldGroup[1], value, list);
    }
    setValue(item.name, value, { shouldValidate: true });
    setInputValue(value);
  };

  const onRemoveData = () => {
    setInputValue('');
    let recordTemp = { ...record };
    if (isGroup) {
      const fieldGroup = item.name.split('.');
      const fieldGroupName = fieldGroup[0];
      const fieldGroupIndex = fieldGroup[1];
      const valueFieldGroup = recordTemp[fieldGroupName];
      const arr = getValuesFieldGroup(valueFieldGroup);
      const listCurrent = arr.filter(i => i?.trim() != recordTemp[item.name]);
      recordTemp[fieldGroupName] = listCurrent.join('@-@');
      const list = [...listValue];
      list[fieldGroupIndex] = '';
      setListValue(list);
    }
    delete recordTemp[item.name];
    setRecord(recordTemp);
    setValue(item.name, '', { shouldValidate: true });
  };

  const getValuesFieldGroup = valueField => {
    const value = valueField || '';
    const arr = value
      ? value
          ?.trim()
          ?.split('@-@')
          .map(item => item.trim())
          .filter(Boolean)
      : [];
    return arr;
  };

  return (
    <>
      {item?.description && (
        <DescriptionField>{item.description}</DescriptionField>
      )}
      <InputWrapper
        focused={focused}
        aria-invalid={!!errors[item.name]}
        className={isEdit ? (item.is_editable ? '' : 'disable') : ''}
        id={item.name}
        widthItem={item.width}
      >
        <InputPlaceholder
          isShow={inputValue != '' || focused}
          focused={focused}
          isDisable={isEdit ? !item.is_editable : false}
          error={!!errors[item.name]}
        >
          {item.label}
          {item.is_required && <span> * </span>}
        </InputPlaceholder>
        <InputTextSub focused={focused} error={!!errors[item.name]}>
          {inputValue?.length}/{item.max_length}
        </InputTextSub>
        <MeasureContent isRight={inputValue != ''}>
          {inputValue != '' ? (
            <IconWrapper onClick={onRemoveData}>
              <span className="icon-close"></span>
            </IconWrapper>
          ) : (
            item.suffix ?? ''
          )}
        </MeasureContent>
        <Input
          value={inputValue}
          {...register(item.name, {
            ...validationsPostings(item, inputValue),
            onChange: e => onChangeText(e.target.value)
          })}
          onBlur={onBlur}
          onFocus={onFocus}
          maxLength={item.max_length}
          readOnly={isEdit ? !item.is_editable : false}
          hidden={item.is_hidden}
          aria-invalid={item.is_required ? !!errors[item.name] : false}
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </InputWrapper>
    </>
  );
};
