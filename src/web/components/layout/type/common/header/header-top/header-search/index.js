import { useEffect, useState } from 'react';
import { SearchButton, SearchInner, SearchInput, SearchWrapper } from './style';
import { useAppContext } from '@/context';
import ModalSearch from './modal-search';
import SearchDetail from './search-detail';
import { filterServices, searchServices } from '@/services';
import { convertObjectToObjectByID } from '@/utils/common';
import { useRouter } from 'next/router';
import { getPopularSearchs } from '@/components/home/search/data';
import { Resources } from '@/resources';

const limit = 5;
const limitForPopular = 10;

const HeaderSearch = ({ config, filterValues }) => {
  const {
    state: { common }
  } = useAppContext();
  const { isMobile } = common;
  const router = useRouter();

  const [isShowSearch, setIsShowSearch] = useState(false);
  const [valueInput, setValueInput] = useState(
    filterValues?.filters?.q?.value || ''
  );
  const [isHaveInput, setIsHaveInput] = useState(false);
  const [listKeyword, setListKeyword] = useState([]);
  const [popularSearch, setPopularSearch] = useState([]);

  /** Effects */
  useEffect(() => {
    if (valueInput) {
      setIsHaveInput(true);
    } else {
      setIsHaveInput(false);
    }
  }, [valueInput]);

  useEffect(() => {
    const debouncing = setTimeout(() => {
      findKeyword(valueInput);
    }, 300);

    return () => clearTimeout(debouncing);
  }, [valueInput]);

  useEffect(() => {
    if (filterValues?.filters?.q?.value) {
      setValueInput(filterValues?.filters?.q?.value);
    } else {
      setValueInput('');
    }
  }, [filterValues]);

  useEffect(() => {
    const popular = getPopularSearchs(limitForPopular);
    setPopularSearch(popular);
  }, [isMobile]);

  /** Functions */
  const onFocusInput = () => {
    setIsShowSearch(true);
  };

  const onBlurInput = () => {
    setTimeout(() => {
      setIsShowSearch(false);
    }, 200);
  };

  const onChangeInput = e => {
    setValueInput(e.target.value);
  };

  const findKeyword = async q => {
    if (q == '') {
      return;
    }
    const resp = await searchServices.getSuggests({ q: q, limit: limit });
    if (resp.success) {
      if (resp.data) {
        setListKeyword(resp.data);
        return resp;
      }
    }
    return null;
  };

  const selectFindingItem = async item => {
    if (item.url && item.url !== '') {
      router.push(item.url);
    } else {
      let filters = convertObjectToObjectByID(filterValues?.filters);
      const resp = await filterServices.getFilterValues({
        ...filters,
        q: valueInput
      });
      if (resp.success) {
        const result = resp.data;
        let url = Resources.pages.listing;
        if (result.filters?.q) {
          url += '?' + `q=${result.filters.q.value}`;
        }

        if (url) {
          router.push(url);
        }
      }
    }
  };

  const handleKeyDown = (e, value) => {
    if (e.key === 'Enter') {
      selectFindingItem(value);
      setIsShowSearch(false);
    }
  };

  return (
    <SearchWrapper
      showSearchPC={config?.desktop?.header?.showSearch}
      showSearchMobile={config?.mobile?.header?.showSearch}
    >
      <SearchInner>
        <SearchInput>
          <img
            src="/icons/search.svg"
            className="search-icon"
            width="24px"
            height="24px"
            alt="search"
          />
          <input
            type="text"
            placeholder="Tìm kiếm"
            onChange={onChangeInput}
            value={valueInput}
            onFocus={onFocusInput}
            onBlur={!isMobile ? onBlurInput : () => {}}
            onKeyDown={e => handleKeyDown(e, valueInput)}
          />

          {!isMobile && (
            <>
              {isShowSearch && (
                <SearchDetail
                  setValueInput={setValueInput}
                  keyListSearch={listKeyword}
                  setCheck={setIsShowSearch}
                  isHaveInput={isHaveInput}
                  isListing={true}
                  selectFindingItem={selectFindingItem}
                  valueInput={valueInput}
                  popularSearch={popularSearch}
                  setActive={() => {}}
                />
              )}
            </>
          )}
        </SearchInput>
        {!isMobile && (
          <SearchButton onClick={selectFindingItem}>
            <span>Tìm việc</span>
            <img
              src="/icons/search-white.svg"
              className="mobile-search-icon"
              width="20px"
              height="20px"
              alt="search"
            />
          </SearchButton>
        )}
      </SearchInner>

      {isMobile && (
        <>
          {isShowSearch && (
            <ModalSearch
              isActive={isShowSearch}
              setActive={setIsShowSearch}
              valueInput={valueInput}
              setValueInput={setValueInput}
              listKeyword={listKeyword}
              isHaveInput={isHaveInput}
              isListing={true}
              selectFindingItem={selectFindingItem}
              handleKeyDown={handleKeyDown}
            />
          )}
        </>
      )}
    </SearchWrapper>
  );
};

export default HeaderSearch;
