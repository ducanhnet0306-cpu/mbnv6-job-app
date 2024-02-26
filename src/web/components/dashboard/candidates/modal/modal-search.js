import React, { useEffect } from 'react';
import styled from 'styled-components';
import queryString from 'query-string';
import { EmployerLogo } from '@/components/common/logo';

const SearchWrapper = styled.div`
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

const Input = styled.input`
  width: 100%;
  height: 100%;
  font-size: 14px;
  line-height: 21px;
  margin-left: 4px;
  ${props => props.pointer && 'cursor: pointer'}
`;

const HeaderWrapper = styled.div`
  height: 57px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-bottom: solid 1px #ecedef;

  .logo {
    width: 115px;
    height: 37px;
  }
`;

const Header = ({ onClose }) => (
  <HeaderWrapper>
    <span />
    <div className="logo">
      <EmployerLogo />
    </div>
    <img
      width={24}
      height={24}
      src="/icons/x-button.svg"
      alt="Close"
      onClick={onClose}
    />
  </HeaderWrapper>
);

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
      <Header onClose={onCloseSearch} />

      <SearchWrapper>
        <InputSearchWrapper>
          <img
            src="/icons/search-icon.svg"
            width={24}
            height={24}
            alt="search-icon"
          />

          <Input
            type="text"
            placeholder="Nhập email, số điện thoại"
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
