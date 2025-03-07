import React from 'react';
import styled from 'styled-components';

const FilterRadioWrapper = styled.div`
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

const FilterRadioItemWrapper = styled(FilterRadioWrapper)``;

const FilterRadioItem = styled.div`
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

const FilterRadio = ({ data = [], title, isActive, name, onChange }) => {
  const onClickRadio = (name, value) => {
    onChange(name, value);
  };

  return (
    <FilterRadioWrapper>
      <Title>{title}</Title>
      {data?.length > 0 &&
        data.map(item => (
          <FilterRadioItemWrapper key={item.name}>
            <FilterRadioItem onClick={() => onClickRadio(name, item.id)}>
              {isActive(item, name) ? (
                <img
                  src="/icons/radio-check.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              ) : (
                <img
                  src="/icons/radio-uncheck.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              )}
              <span>{item.name}</span>
            </FilterRadioItem>
          </FilterRadioItemWrapper>
        ))}
    </FilterRadioWrapper>
  );
};

export default FilterRadio;
