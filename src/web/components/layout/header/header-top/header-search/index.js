import { SearchButton, SearchInner, SearchInput, SearchWrapper } from './style';

const HeaderSearch = ({ config }) => {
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
          <input type="text" placeholder="Tìm kiếm" />
        </SearchInput>
        <SearchButton>
          <span>Tìm ngay</span>
          <img
            src="/icons/search-white.svg"
            className="mobile-search-icon"
            width="20px"
            height="20px"
          />
        </SearchButton>
      </SearchInner>
    </SearchWrapper>
  );
};

export default HeaderSearch;
