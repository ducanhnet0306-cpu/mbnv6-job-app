import React, { useEffect, useState } from 'react';
import { ModalFooter, ModalHeader } from '../style';
import { styled } from 'styled-components';
import { Constant } from '@/resources';
import { NumericFormat } from 'react-number-format';

const TopContent = styled.div`
  padding: 24px 16px 24px 16px;
`;

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;

const InputPriceWrapper = styled.div`
  width: 100%;
  cursor: pointer;
  height: 48px;
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;
  display: flex;
  align-items: center;
`;

const ContentWrapper = styled.ul`
  list-style: none;
  max-height: 70vh;
  height: 495px;
  padding: 0px 0px 0px 16px;
`;

export const CheckboxItem = styled.li`
  cursor: pointer;
  margin-bottom: 16px;
  font-size: 16px;
  line-height: 22px;
  background: url('/icons/radio-uncheck.svg') left center no-repeat;

  &.active {
    background: url('/icons/radio-check.svg') left center no-repeat;
  }

  span {
    margin-left: 25px;
    font-size: 14px;
    line-height: 21px;
  }
`;

const InputNumber = styled.div`
  position: relative;
  width: calc(50% - 4px);
  input {
    padding: 13px 9px 13px 13px;
    border: 1px solid #dadcdf;
    border-radius: 8px;
    text-align: right;
    width: 100%;
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    height: 46px;
    padding-right: ${props => (props.isVal ? '63px' : '37px')};
    font-family: Arial;
  }
`;

const UnitText = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  height: 100%;
  top: 0;
  right: 37px;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  pointer-events: none;
`;

const NoteText = styled.div`
  position: absolute;
  padding: 0px 4px;
  font-weight: 400;

  ${props =>
    props.isShow
      ? `
      left: 16px;
      top: -10px;
      background: #fff;
      font-size: 12px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;' : ''}
  `
      : `
    left: 16px;
    top: 12px;
    font-size: 14px;
  `}
`;

export const ModalSlider = props => {
  const {
    setActiveSubModal,
    isActiveSubModal,
    item,
    recordFilter,
    setRecordFilter
  } = props;

  const isCurrency = item.input_format == Constant.posting.currency;
  const thousandSeparator =
    item.input_format == Constant.posting.year ? '' : '.';
  const UNIT_PROFIX = isCurrency ? 1000 : 1;

  const [isIndex, setIsIndex] = useState(-1);
  const [minVal, setMinVal] = useState('');
  const [maxVal, setMaxVal] = useState('');
  const [salaryName, setSalaryName] = useState('');
  const [count, setCount] = useState(0);

  let minValConvert = minVal == '' ? 0 : minVal;
  let maxValConvert = maxVal == '' ? 0 : maxVal;

  /** Effects */
  useEffect(() => {
    if (recordFilter[item.field]) {
      setMinVal(recordFilter[item.field].min / UNIT_PROFIX);
      setMaxVal(recordFilter[item.field].max / UNIT_PROFIX);
    }
  }, []);

  useEffect(() => {
    minValConvert = minVal == '' ? 0 : minVal;
    maxValConvert = maxVal == '' ? 0 : maxVal;
  }, [minVal, maxVal]);

  useEffect(() => {
    setCount(minValConvert == 0 && maxValConvert == 0 ? 0 : 1);
    let indexData = -1;
    item.ranges.forEach((data, i) => {
      if (
        minValConvert * UNIT_PROFIX == data.from &&
        maxValConvert * UNIT_PROFIX == data.to
      ) {
        indexData = i;
      }
    });

    setIsIndex(indexData > -1 ? indexData : -1);
  }, [minValConvert, maxValConvert]);

  /** Functions */
  const onClose = () => {
    setActiveSubModal(false);
  };

  const handleClick = (index, child) => {
    setIsIndex(index);
    setMinVal(parseFloat(child.from) / UNIT_PROFIX);
    setMaxVal(parseFloat(child.to) / UNIT_PROFIX);
    setSalaryName(child.name);
  };

  const onSubmit = () => {
    let recordTemp = { ...recordFilter };

    if (minValConvert == 0 && maxValConvert == 0) {
      delete recordTemp[item.field];
    } else {
      if (minValConvert > maxValConvert) {
        recordTemp[item.field] =
          (parseInt(maxValConvert) * UNIT_PROFIX).toString() +
          '-' +
          (parseInt(minValConvert) * UNIT_PROFIX).toString();
      } else {
        recordTemp[item.field] =
          (parseInt(minValConvert) * UNIT_PROFIX).toString() +
          '-' +
          (parseInt(maxValConvert) * UNIT_PROFIX).toString();
      }
    }

    setRecordFilter(recordTemp);
    setActiveSubModal(false);
  };

  const onReset = () => {
    setMinVal('');
    setMaxVal('');
    setIsIndex(-1);
    setSalaryName('');
  };

  const onChangeValue = (callback, values) => {
    callback(values.value);
  };

  return (
    <>
      <ModalHeader label="Mức lương" onClose={onClose} />

      <TopContent>
        <InputWrapper>
          <InputNumber isVal={minVal > 0 && isCurrency}>
            <NumericFormat
              decimalSeparator=","
              thousandSeparator={thousandSeparator}
              displayType="input"
              type="tel"
              value={minVal == 0 ? '' : minVal}
              allowNegative={false}
              onValueChange={values => onChangeValue(setMinVal, values)}
            />
            {isCurrency && <UnitText>{minVal > 0 ? '.000' : ''}</UnitText>}
            <NoteText isShow={minVal > 0}>Lương tối thiểu</NoteText>
          </InputNumber>

          <InputNumber isVal={maxVal > 0 && isCurrency}>
            <NumericFormat
              decimalSeparator=","
              thousandSeparator={thousandSeparator}
              displayType="input"
              type="tel"
              value={maxVal == 0 ? '' : maxVal}
              allowNegative={false}
              onValueChange={values => onChangeValue(setMaxVal, values)}
            />
            {isCurrency && <UnitText>{maxVal > 0 ? '.000' : ''}</UnitText>}
            <NoteText isShow={maxVal > 0}>Lương tối đa</NoteText>
          </InputNumber>
        </InputWrapper>
      </TopContent>

      <ContentWrapper>
        {item.ranges.map((child, index) => (
          <>
            <CheckboxItem
              key={child.id}
              onClick={() => handleClick(index, child)}
              className={isIndex == index && 'active'}
            >
              <span>{child.name}</span>
            </CheckboxItem>
          </>
        ))}
      </ContentWrapper>

      <ModalFooter
        isActiveSubModal={isActiveSubModal}
        onSubmit={onSubmit}
        onReset={onReset}
        count={count}
      />
    </>
  );
};
