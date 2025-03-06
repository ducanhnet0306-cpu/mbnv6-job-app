import React, { useState } from 'react';
import styled from 'styled-components';

const FilterCheckboxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 14px;
  line-height: 21px;
  color: #000000;
`;

const FilterCheckboxItemWrapper = styled(FilterCheckboxWrapper)``;

const FilterCheckboxItem = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;

  > span {
    font-size: 14px;
    line-height: 21px;
    color: #000000;
  }
`;

const ShowMore = styled.div`
  font-size: 12px;
  line-height: 18px;
  color: #084ab9;
  cursor: pointer;
`;

const ExpendWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const FilterCheckbox = ({
  data = [],
  title,
  isActive,
  onChange,
  name,
  params,
  isCount = false,
  isShowMore = false,
  slice
}) => {
  const [showAll, setShowAll] = useState(false);
  const displayedData = isShowMore && !showAll ? data.slice(0, slice) : data;
  const onClickCheckbox = (name, value) => {
    onChange(name, value);
  };
  return (
    <FilterCheckboxWrapper>
      <Title>
        {title}{' '}
        {isCount && params[name]?.length > 0 && `(${params[name]?.length})`}
      </Title>
      {displayedData?.length > 0 &&
        displayedData.map(item => (
          <FilterCheckboxItemWrapper key={item.name}>
            <FilterCheckboxItem onClick={() => onClickCheckbox(name, item.id)}>
              {isActive(item, name) ? (
                <img
                  src="/icons/checkbox-icon-active.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              ) : params[name]?.length >= 3 ? (
                <img
                  src="/icons/checkbox-icon-disable.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              ) : (
                <img
                  src="/icons/checkbox-icon.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              )}
              <span>{item.name}</span>
            </FilterCheckboxItem>
          </FilterCheckboxItemWrapper>
        ))}

      {isShowMore && (
        <ShowMore onClick={() => setShowAll(!showAll)}>
          {!showAll ? (
            <ExpendWrapper>
              <img
                src="/icons/16/chevron-down-blue.svg"
                width={16}
                height={16}
                alt=""
              />
              <span>Hiển thị tất cả</span>
            </ExpendWrapper>
          ) : (
            <ExpendWrapper>
              <img
                src="/icons/16/chevron-up-blue.svg"
                width={16}
                height={16}
                alt=""
              />
              <span>Thu gọn</span>
            </ExpendWrapper>
          )}
        </ShowMore>
      )}
    </FilterCheckboxWrapper>
  );
};

export default FilterCheckbox;
