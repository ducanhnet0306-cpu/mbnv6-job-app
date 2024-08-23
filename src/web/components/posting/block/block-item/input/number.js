import { useEffect, useState } from 'react';

import {
  InputPlaceholder,
  InputWrapper,
  MeasureContent,
  IconWrapper,
  ErrorSpan
} from './style';
import { validationsPostings } from 'utils/validation';
import { Constant } from 'resources';
import { convertNumberToLetter } from 'utils/common';
import styled from 'styled-components';
import NumberFormat, {
  NumberFormatBase,
  NumericFormat
} from 'react-number-format';

const PriceWord = styled.p`
  font-size: 12px;
  margin-top: 4px;
  color: #52abf4;
  font-weight: bold;
  margin-left: 14px;
`;

export const InputNumber = props => {
  const { item, record, setRecord, register, isEdit, errors, setValue } = props;

  const [focused, setFocused] = useState(false);
  const [priceWord, setPriceWord] = useState('');
  const [inputValue, setInputValue] = useState(record[item.name] ?? '');
  useEffect(() => {
    if (record[item.name]) {
      setValue(item.name, record[item.name], { shouldValidate: true });
    }
  }, []);

  useEffect(() => {
    if (inputValue == '') {
      let recordTemp = { ...record };
      delete recordTemp[item.name];
      setRecord(recordTemp);
    }
    console.log(
      'convertNumberToLetter(inputValue) >>',
      convertNumberToLetter(inputValue)
    );

    setPriceWord(convertNumberToLetter(inputValue));
  }, [inputValue]);

  const onFocus = () => setFocused(true);
  const onBlur = () => {
    setFocused(false);
    let recordTemp = { ...record };
    recordTemp[item.name] = inputValue;
    setRecord(recordTemp);
  };

  const onChangeNumber = (item, values) => {
    setInputValue(values.floatValue ?? '');
    setValue(item.name, values.floatValue ?? '', { shouldValidate: true });
  };

  return (
    <>
      <InputWrapper
        focused={focused}
        isCurrency={item.input_type == Constant.posting.currency}
        className={isEdit ? (item.is_editable ? '' : 'disable') : ''}
        aria-invalid={!!errors[item.name]}
        id={item.name}
        widthItem={item.width}
        fullWidth={record?.flow_id === Constant.subcategory_id.find_job}
      >
        <InputPlaceholder
          isShow={String(inputValue) != '' || focused}
          focused={focused}
          isDisable={isEdit ? !item.is_editable : false}
          error={!!errors[item.name]}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <MeasureContent isRight={String(inputValue) != ''}>
          {String(inputValue) != '' ? (
            <IconWrapper type="button" onClick={() => setInputValue('')}>
              <span className="icon-close"></span>
            </IconWrapper>
          ) : (
            item.suffix ?? ''
          )}
        </MeasureContent>
        <NumericFormat
          className="input-number"
          thousandSeparator="."
          decimalSeparator=","
          displayType="input"
          type="text"
          value={inputValue}
          allowNegative={false}
          decimalScale={item.data_type == Constant.posting.data.decima ? 2 : 0}
          onValueChange={values => onChangeNumber(item, values)}
          onFocus={onFocus}
          {...register(item.name, validationsPostings(item, inputValue))}
          isAllowed={values => {
            const { value } = values;
            return item.is_max_value ? value <= item.max_value : true;
          }}
          aria-invalid={item.is_required ? !!errors[item.name] : false}
          onBlur={onBlur}
          inputMode="decimal"
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
        {item.input_type == Constant.posting.currency && !errors[item.name] && (
          <PriceWord>
            {String(inputValue) == '' ? 'Nhập giá bán' : priceWord}
          </PriceWord>
        )}
      </InputWrapper>
    </>
  );
};
