import { useOnClickOutside } from '@/hooks/use-click-outside';
import { device } from '@/styles/break-points';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';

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
  position: relative;
`;

const SuggestWrapper = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  left: 0;
  top: 69px;
  width: 100%;
  background-color: #ffffff;
  box-shadow: 0px 1px 4px 0px #00537d1f;
  height: auto;
  max-height: 168px;
  overflow-y: auto;
  border-radius: 4px;
  z-index: 10;

  &::-webkit-scrollbar {
    width: 0;
  }

  ${device.down.md`
    top: 44px;
  `}
`;

const SuggestItem = styled.div`
  position: relative;
  padding: 8px 16px;
  font-size: 14px;
  line-height: 21px;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
  }

  strong {
    font-weight: 600;
  }

  ${device.up.md`
    &:hover {
      background-color: #dcf4fd;
    }
  `}
`;

const SuffixIcon = styled.div`
  width: 32px;
  height: 32px;
  position: absolute;
  right: 4px;
  bottom: 4px;

  ${device.up.md`
    display: none;
  `}
`;

const FilterInputCompanies = ({
  title,
  placeholder,
  suggestData = [],
  valueInput,
  setValue,
  params,
  setParams,
  name,
  suffixIcon = '',
  fetchData,
  defaultValues
}) => {
  const [suggestions, setSuggestions] = useState(suggestData);
  const [showSuggest, setShowSuggest] = useState(false);

  const ref = useRef(null);

  useOnClickOutside(ref, () => {
    if (showSuggest) setShowSuggest(false);
  });

  useEffect(() => {
    setSuggestions(getSuggestions(valueInput));
    if (suggestions.length === 0) {
      setSuggestions(suggestData);
    }
  }, [suggestData]);

  // Lọc kết quả dựa trên từ khóa tìm kiếm
  const getSuggestions = value => {
    if (!value) return [];

    const lowerCaseSearchTerm = value.toLowerCase();

    return suggestData.filter(company => {
      // Kiểm tra nếu company chứa từ khóa tìm kiếm (không phân biệt hoa thường)
      return company.toLowerCase().includes(lowerCaseSearchTerm);
    });
  };

  // Highlight chữ cái được match với danh sách gợi ý
  const highlightText = (text, search) => {
    if (!search) return text;

    const lowerCaseText = text.toLowerCase();
    const lowerCaseKeyword = search.toLowerCase();

    // Kiểm tra xem text có chứa keyword hay không
    if (!lowerCaseText.includes(lowerCaseKeyword)) {
      return text;
    }

    // Tìm vị trí của keyword trong text
    const startIndex = lowerCaseText.indexOf(lowerCaseKeyword);
    const endIndex = startIndex + search.length;

    // Tách text thành 3 phần: phần trước, phần match, và phần sau
    const beforeMatch = text.substring(0, startIndex);
    const matchedPart = text.substring(startIndex, endIndex);
    const afterMatch = text.substring(endIndex);

    return (
      <>
        {beforeMatch}
        <strong>{matchedPart}</strong>
        {afterMatch}
      </>
    );
  };

  const onChangeInput = e => {
    setValue(e.target.value);
    setSuggestions(getSuggestions(e.target.value));
    setShowSuggest(true);
  };

  // Xử lý khi click vào gợi ý
  const onClickSuggest = (item, name) => {
    const newParams = { ...defaultValues, [name]: item };
    setSuggestions(getSuggestions(item));
    setParams(newParams);
    setValue(item);
    fetchData(newParams);

    setShowSuggest(false);
  };

  const onSearch = () => {
    setParams({ ...defaultValues, [name]: valueInput, page: 1 });
    fetchData({ ...defaultValues, [name]: valueInput, page: 1 });
  };

  // Xử lý khi nhấn Enter
  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      const newParams = { ...defaultValues, [name]: valueInput };
      setParams(newParams);
      fetchData(newParams);
      setShowSuggest(false);
    }
  };

  return (
    <FilterInputWrapper>
      <Title className={'pc-only'}>{title}</Title>

      <Input
        value={valueInput}
        placeholder={placeholder}
        onChange={onChangeInput}
        onFocus={() => setShowSuggest(true)}
        onKeyDown={handleKeyDown}
      />

      {suffixIcon && (
        <SuffixIcon onClick={onSearch}>
          <img src={suffixIcon} alt="" width={32} height={32} />
        </SuffixIcon>
      )}

      {showSuggest && valueInput && suggestions.length > 0 && (
        <SuggestWrapper ref={ref}>
          {suggestions.map(item => (
            <SuggestItem
              key={item.id}
              onClick={() => onClickSuggest(item, name)}
            >
              {highlightText(item, valueInput)}
            </SuggestItem>
          ))}
        </SuggestWrapper>
      )}
    </FilterInputWrapper>
  );
};

export default FilterInputCompanies;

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
  color: #212325;
  font-weight: normal;
  transition: all 0.1s;
  line-height: 21px;
  -webkit-transition: 0.3s;
  transition: 0.3s;

  &:focus {
    border: 1px solid #084ab9;
  }

  ::placeholder {
    color: var(--cement-dark);
  }

  ${device.down.md`
    padding: 0 40px 0 16px;
  `}
`;
