import { useState } from 'react';
import { SearchButton, SearchInner, SearchInput, SearchWrapper } from './style';
import { useAppContext } from '@/context';
import ModalSearch from './modal-search';

const HeaderSearch = ({ config }) => {
  const {
    state: { common }
  } = useAppContext();
  const { isMobile } = common;

  const [isShowSearch, setIsShowSearch] = useState(false);
  const [valueInput, setValueInput] = useState();

  /** Functions */
  const onFocusInput = () => {
    if (isMobile) {
      setIsShowSearch(true);
    }
  };

  const onChangeInput = e => {
    setValueInput(e.target.value);
  };

  const onSubmit = () => {};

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
          />
          <input
            type="text"
            placeholder="Tìm kiếm"
            onChange={onChangeInput}
            value={valueInput}
            onFocus={onFocusInput}
          />
        </SearchInput>
        <SearchButton>
          <span onClick={onSubmit}>Tìm ngay</span>
          <img
            src="/icons/search-white.svg"
            className="mobile-search-icon"
            width="20px"
            height="20px"
          />
        </SearchButton>
      </SearchInner>

      {isMobile && (
        <>
          {isShowSearch && (
            <ModalSearch isActive={isShowSearch} setActive={setIsShowSearch} />
          )}
        </>
      )}
    </SearchWrapper>
  );
};

export default HeaderSearch;
