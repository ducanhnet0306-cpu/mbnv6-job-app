import React, { Fragment } from 'react';
import {
  ButtonSearch,
  Input,
  InputWrapper,
  OptionsContent,
  OptionsWrapper
} from './style';
import { LineHR } from '@/components/common';

const RenderTypeClick = ({
  hasSearch,
  search,
  valueInput,
  listFind,
  onClickAll,
  formValue,
  titleAll,
  isActive,
  onSelect,
  itemActive
}) => {
  return (
    <OptionsContent>
      {hasSearch && (
        <InputWrapper>
          <ButtonSearch type="button" />
          <Input placeholder={`Tìm ${itemActive.label}`} onChange={search} />
        </InputWrapper>
      )}

      <OptionsWrapper>
        {hasSearch && !valueInput && (
          <>
            <li className={!formValue && 'active'} onClick={onClickAll}>
              {titleAll}
            </li>
            <LineHR />
          </>
        )}
        {listFind.map((item, index) => (
          <Fragment key={index}>
            <li
              className={isActive(item) ? 'active' : ''}
              onClick={() => onSelect(item)}
            >
              {item.name}
            </li>

            <LineHR />
          </Fragment>
        ))}
      </OptionsWrapper>
    </OptionsContent>
  );
};

export default RenderTypeClick;
