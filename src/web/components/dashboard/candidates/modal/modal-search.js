import React, { useEffect } from 'react';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import styled from 'styled-components';
import queryString from 'query-string';

const SearchWrapper = styled.div`
  height: 100vh;
  padding: 16px 12px;
`;

const InputSearchWrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 16px;
  height: 40px;
  border: solid 1px #000000;
  border-radius: 8px;
  background-color: #ffffff;
`;

export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 100%;
  font-size: 14px;
  line-height: 21px;
  margin-left: 4px;
  ${props => props.pointer && 'cursor: pointer'}
`;

const ModalSearchCandidate = props => {
  const { handleKeyDown, setOpenSearch, valueInput, setValueInput } = props;

  useEffect(() => {
    const { keyword } = queryString.parse(location.search);
    if (keyword) {
      setValueInput(keyword);
    }
  }, []);

  const onCloseSearch = () => {
    setOpenSearch(false);
  };

  const onChangeInput = e => {
    setValueInput(e.target.value);
  };

  return (
    <>
      <ModalHeader onClose={onCloseSearch} isAll={true} />

      <SearchWrapper>
        <InputSearchWrapper>
          <img src="/icons/search-icon.svg" width={24} height={24} />

          <Input
            placeholder="Nhập tên công việc, công ty..."
            value={valueInput}
            onChange={onChangeInput}
            onKeyDown={handleKeyDown}
          />
        </InputSearchWrapper>
      </SearchWrapper>
    </>
  );
};

export default ModalSearchCandidate;
