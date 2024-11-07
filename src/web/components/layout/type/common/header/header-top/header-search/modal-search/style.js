import { Input } from '@/components/home/search/style';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import { useEffect, useState } from 'react';
import SearchDetail from '../search-detail';
import { styled } from 'styled-components';
import { useAppContext } from '@/context';
import { getPopularSearches } from '@/components/home/search/data';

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

const TitleSearch = styled.div`
  position: relative;
  width: 100%;
  color: var(--default);
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  margin-top: 16px;

  span {
    font-weight: 700;
  }
`;

export const ModalInputSearch = props => {
  const {
    isActive,
    setActive,
    setValueInput,
    listKeyword,
    isHaveInput,
    valueInput,
    isListing,
    selectFindingItem,
    handleKeyDown,
    handleClickSearch
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [isShowSuggest, setIsShowSuggest] = useState(false);
  const [popularSearch, setPopularSearch] = useState([]);

  //** Effect */
  useEffect(() => {
    const popular = getPopularSearches();
    setPopularSearch(popular);
  }, [isMobile]);

  /** Functions */
  const onCloseModal = () => {
    setActive(false);
  };

  const onChangeInput = e => {
    setValueInput(e.target.value);
  };

  const onFocusInput = () => {
    setIsShowSuggest(true);
  };

  const onBlurInput = () => {
    setTimeout(() => {
      setIsShowSuggest(false);
    }, 200);
  };

  const onClickSearch = value => {
    selectFindingItem(value);
    setActive(false);
  };

  return (
    <>
      <ModalHeader onClose={onCloseModal} isAll={true} />

      <SearchWrapper>
        <InputSearchWrapper>
          <img
            src="/icons/search-icon.svg"
            width={24}
            height={24}
            alt="search-icon"
          />

          <Input
            placeholder="Nhập tên công việc, công ty..."
            value={valueInput}
            onChange={onChangeInput}
            onFocus={onFocusInput}
            onBlur={onBlurInput}
            onKeyDown={e => handleKeyDown(e, valueInput)}
            autoFocus
          />

          {isShowSuggest && (
            <>
              <SearchDetail
                setValueInput={setValueInput}
                setCheck={setIsShowSuggest}
                isHaveInput={isHaveInput}
                keyListSearch={listKeyword}
                isListing={isListing}
                selectFindingItem={selectFindingItem}
                valueInput={valueInput}
                popularSearch={popularSearch}
                setActive={setActive}
              />
            </>
          )}
        </InputSearchWrapper>

        {listKeyword.length == 0 && isHaveInput && (
          <TitleSearch>
            Tìm kiếm từ khóa{' '}
            <span onClick={() => onClickSearch(valueInput)}>{valueInput}</span>
          </TitleSearch>
        )}
      </SearchWrapper>
    </>
  );
};
