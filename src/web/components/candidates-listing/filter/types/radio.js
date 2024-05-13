import React, { Fragment } from 'react';
import { OptionsContent, OptionsWrapper } from './style';
import { LineHR } from '@/components/common';
import { RadioItemWrapper } from '../modals/sub-modal/style';

const RenderTypeRadio = ({
  onClickAll,
  valueInput,
  formValue,
  titleAll,
  listFind,
  onSelect,
  isActive
}) => {
  return (
    <OptionsContent>
      <OptionsWrapper>
        {!valueInput && (
          <>
            <RadioItemWrapper onClick={onClickAll}>
              {!formValue ? (
                <img src="/icons/radio-check.svg" alt="" />
              ) : (
                <img src="/icons/radio-uncheck.svg" alt="" />
              )}
              <span className="content-all">{titleAll}</span>
            </RadioItemWrapper>
            <LineHR />
          </>
        )}
        {listFind.map((item, index) => (
          <Fragment key={index}>
            <RadioItemWrapper onClick={() => onSelect(item)}>
              {isActive(item) ? (
                <img src="/icons/radio-check.svg" alt="" />
              ) : (
                <img src="/icons/radio-uncheck.svg" alt="" />
              )}
              <span className="content-all">{item.name}</span>
            </RadioItemWrapper>
            <LineHR />
          </Fragment>
        ))}
      </OptionsWrapper>
    </OptionsContent>
  );
};

export default RenderTypeRadio;
