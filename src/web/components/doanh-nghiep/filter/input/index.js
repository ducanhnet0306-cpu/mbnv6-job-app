import React from 'react';
import styled from 'styled-components';

const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 40px;
  outline: none;
  padding: 0 16px;
  border: 1px solid #dadcdf;
  border-radius: 4px;
  font-size: 14px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  line-height: 21px;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 14px;
  line-height: 21px;
  color: #000000;
`;

const FilterInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const FilterInput = ({ title, placeholder, onChange }) => {
  return (
    <FilterInputWrapper>
      <Title>{title}</Title>
      <Input placeholder={placeholder} onChange={onChange} />
    </FilterInputWrapper>
  );
};

export default FilterInput;
