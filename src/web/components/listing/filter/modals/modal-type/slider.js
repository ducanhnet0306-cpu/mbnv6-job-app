import { Fragment, useEffect, useState } from 'react';
import { ModalFooter } from '../style';
import styled from 'styled-components';
import { Constant } from '@/resources';
import { NumericFormat } from 'react-number-format';
import { convertNumberToLetter } from '@/utils/common';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '@/components/common/popup';
import { device } from '@/styles/break-points';

const TopContent = styled.div`
  padding: 24px 16px 6px 16px;
`;

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;

const ContentWrapper = styled.ul`
  list-style: none;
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

const InputNumberWrapper = styled.div`
  position: relative;
  width: 241px;
  border: 1px solid #dadcdf;
  border-radius: 8px;
  height: 51px;
  input {
    padding: 13px 9px 0px 13px;
    text-align: left;
    width: 100%;
    height: 100%;
    font-weight: 400;
    font-size: 14px;
    font-family: Arial;
    background: none;
    ${device.down.lg`
      font-size: 16px;
    `}
  }
`;

const NoteText = styled.div`
  position: absolute;
  padding: 0px 4px;
  font-weight: 400;

  ${props =>
    props.isShow
      ? `
      left: 10px;
      top: 2px;
      background: none;
      font-size: 12px;
      color: #B1B3B5;
  `
      : `
    left: 10px;
    top: 14px;
    font-size: 14px;
  `}

  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
`;

const ShowDetailSalaryRange = styled.p`
  padding-top: 6px;
  line-height: 18px;
  font-weight: 400;
  font-size: 12px;
  color: #b1b3b5;
`;

export const ModalSlider = props => {
  const {
    setActiveSubModal,
    isActiveSubModal,
    item,
    recordFilter,
    setRecordFilter
  } = props;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const thousandSeparator =
    item.input_format == Constant.posting.year ? '' : '.';

  const [isIndex, setIsIndex] = useState(-1);
  const [minVal, setMinVal] = useState('');
  const [maxVal, setMaxVal] = useState('');
  const [count, setCount] = useState(0);
  const [isFocusMinVal, setIsFocusMinVal] = useState(false);
  const [isFocusMaxVal, setIsFocusMaxVal] = useState(false);

  let minValConvert = minVal == '' ? 0 : +minVal;
  let maxValConvert = maxVal == '' ? 0 : +maxVal;

  const UNIT_PROFIX = 1;

  /** Effects */
  useEffect(() => {
    if (recordFilter[item.field]) {
      setMinVal(recordFilter[item.field].min);
      setMaxVal(recordFilter[item.field].max);
    }
  }, []);

  useEffect(() => {
    setCount(minValConvert == 0 && maxValConvert == 0 ? 0 : 1);
    let indexData = -1;
    item.ranges.forEach((data, i) => {
      if (minValConvert == data.from && maxValConvert == data.to) {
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
    setMinVal(parseFloat(child.from));
    setMaxVal(parseFloat(child.to));
  };

  const onSubmit = () => {
    let recordTemp = { ...recordFilter };

    if (minValConvert == 0 && maxValConvert == 0) {
      delete recordTemp[item.field];
    } else {
      if (minValConvert > maxValConvert) {
        recordTemp[item.field] = {
          min: parseFloat(maxValConvert),
          max: parseFloat(minValConvert)
        };
      } else {
        recordTemp[item.field] = {
          min: parseFloat(minValConvert),
          max: parseFloat(maxValConvert)
        };
      }
    }

    setRecordFilter(recordTemp);
    setActiveSubModal(false);
  };

  const onReset = () => {
    setMinVal('');
    setMaxVal('');
    setIsIndex(-1);
  };

  const onChangeValue = (callback, values) => {
    callback(values.value);
  };

  const onFocusInput = type => {
    if (type == 'minVal') {
      setIsFocusMinVal(true);
    } else if (type == 'maxVal') {
      setIsFocusMaxVal(true);
    }
  };

  const onBlurInput = type => {
    if (type == 'minVal') {
      setIsFocusMinVal(false);
    } else if (type == 'maxVal') {
      setIsFocusMaxVal(false);
    }
  };

  const renderNoteWord = () => {
    if (minVal == 0 && maxVal == 0) {
      return '';
    }
    if (minVal == 0 && maxVal > 0) {
      switch (item.input_format) {
        case Constant.posting.currency:
          return `Dưới ${convertNumberToLetter(maxVal * UNIT_PROFIX)}`;
        case Constant.posting.year:
          return `Dưới ${maxVal} ${item.suffix}`;
        default:
          return `Dưới ${toCommas(maxVal * UNIT_PROFIX)} ${item.suffix}`;
      }
    }
    switch (item.input_format) {
      case Constant.posting.currency:
        return `Từ ${convertNumberToLetter(
          minVal * UNIT_PROFIX
        )} đến ${convertNumberToLetter(maxVal * UNIT_PROFIX)}`;
      case Constant.posting.year:
        return `Từ ${minVal} đến ${maxVal} ${item.suffix}`;
      default:
        return `Từ ${toCommas(minVal * UNIT_PROFIX)} đến ${toCommas(
          maxVal * UNIT_PROFIX
        )} ${item.suffix}`;
    }
  };

  const renderContent = () => (
    <div>
      <TopContent>
        <InputWrapper>
          <InputNumberWrapper>
            <NumericFormat
              decimalSeparator=","
              thousandSeparator={thousandSeparator}
              displayType="input"
              type="tel"
              value={minVal}
              allowNegative={false}
              onValueChange={values => onChangeValue(setMinVal, values)}
              onFocus={() => onFocusInput('minVal')}
              onBlur={() => onBlurInput('minVal')}
            />
            <NoteText isShow={isFocusMinVal || (minVal !== '' && minVal >= 0)}>
              Lương tối thiểu
            </NoteText>
          </InputNumberWrapper>

          <InputNumberWrapper>
            <NumericFormat
              decimalSeparator=","
              thousandSeparator={thousandSeparator}
              displayType="input"
              type="tel"
              value={maxVal}
              allowNegative={false}
              onValueChange={values => onChangeValue(setMaxVal, values)}
              onFocus={() => onFocusInput('maxVal')}
              onBlur={() => onBlurInput('maxVal')}
            />
            <NoteText isShow={isFocusMaxVal || (maxVal !== '' && maxVal >= 0)}>
              Lương tối đa
            </NoteText>
          </InputNumberWrapper>
        </InputWrapper>
        <ShowDetailSalaryRange>{renderNoteWord()}</ShowDetailSalaryRange>
      </TopContent>

      <ContentWrapper>
        {item.ranges.map((child, index) => (
          <Fragment key={index}>
            <CheckboxItem
              onClick={() => handleClick(index, child)}
              className={isIndex == index && 'active'}
            >
              <span>{child.name}</span>
            </CheckboxItem>
          </Fragment>
        ))}
      </ContentWrapper>
    </div>
  );

  return (
    <>
      <Popup
        headerConfig={{
          title: 'Mức lương',
          hasBack: true,
          onBack: onClose,
          hasClose: false
        }}
        isSubModal
        onClose={onClose}
        type={isMobile ? PopupType.subModal : PopupType.center}
        height={isMobile ? '100%' : '620px'}
        open
        body={renderContent()}
        footer={
          <ModalFooter
            isActiveSubModal={isActiveSubModal}
            onSubmit={onSubmit}
            onReset={onReset}
            count={count}
          />
        }
      />
    </>
  );
};
