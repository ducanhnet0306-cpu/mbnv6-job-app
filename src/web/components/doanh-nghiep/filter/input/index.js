import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { device } from '@/styles/break-points';
import React, { useRef, useState } from 'react';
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

  &::-webkit-scrollbar {
    width: 0;
  }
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

const FilterInput = ({
  title,
  placeholder,
  onChange,
  suggestData = [],
  params,
  name,
  fetchData
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [suggestions, setSuggestions] = useState([]);
  const [showSuggest, setShowSuggest] = useState(false);

  const ref = useRef(null);

  useOnClickOutside(ref, () => {
    if (showSuggest) setShowSuggest(false);
  });

  // Xử lý tìm kiếm
  const getSuggestions = value => {
    const inputValue = value.trim().toLowerCase();

    // Xử lý trường hợp đặc biệt cho TPHCM
    if (inputValue === 'hồ' || inputValue === 'hcm') {
      const findItem = suggestData.find(i => i === 'TP.HCM');
      return [findItem];
    }

    if (!inputValue) return [];

    return suggestData.filter(suggest => {
      const suggestLower = suggest.toLowerCase();
      return (
        suggestLower.startsWith(inputValue) ||
        (suggest === 'TPHCM' &&
          (inputValue.includes('hcm') || inputValue.includes('hồ')))
      );
    });
  };

  //Highlight chữ cái được match với danh sách gợi ý
  const highlightText = (text, search) => {
    console.log('text: ', text);
    if (text === 'TPHCM') return text;

    const searchLength = search.length;
    if (
      searchLength > 0 &&
      text.toLowerCase().startsWith(search.toLowerCase())
    ) {
      return (
        <>
          <strong>{text.slice(0, searchLength)}</strong>
          {text.slice(searchLength)}
        </>
      );
    }
    return text;
  };

  const onChangeInput = e => {
    onChange(name, e.target.value);
    setSuggestions(getSuggestions(e.target.value));
    setShowSuggest(true);
  };

  // Xử lý khi click vào gợi ý
  const onClickSuggest = (item, name) => {
    if (isMobile) {
      onChange(name, item);
      setSuggestions(getSuggestions(item));
    } else {
      onChange(name, item);
      setSuggestions(getSuggestions(item));
      fetchData({ ...params, [name]: item });
    }

    setShowSuggest(false);
  };

  // Xử lý khi nhấn Enter
  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      if (isMobile) {
        setShowSuggest(false);
      } else {
        fetchData(params);
        setShowSuggest(false);
      }
    }
  };

  console.log('suggestions', suggestions);

  return (
    <FilterInputWrapper>
      <Title className={name === 'keyword' && 'pc-only'}>{title}</Title>

      <Input
        value={params[name]}
        placeholder={placeholder}
        onChange={onChangeInput}
        onFocus={() => setShowSuggest(true)}
        onKeyDown={handleKeyDown}
      />

      {showSuggest && params[name] && suggestions.length > 0 && (
        <SuggestWrapper ref={ref}>
          {suggestions.map(item => (
            <SuggestItem
              key={item.id}
              onClick={() => onClickSuggest(item, name)}
            >
              {highlightText(item, params[name])}
            </SuggestItem>
          ))}
        </SuggestWrapper>
      )}
    </FilterInputWrapper>
  );
};

export default FilterInput;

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
`;
