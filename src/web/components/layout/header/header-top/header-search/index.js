import BackgroundImageStatic from "components/common/background-image";
import { SearchButton, SearchInner, SearchInput, SearchWrapper } from "./style";

const HeaderSearch = ({ layoutConfig }) => {
  return (
    <SearchWrapper layoutConfig={layoutConfig}>
      <SearchInner>
        <SearchInput>
          <BackgroundImageStatic
            className="search-icon"
            widthSize="24px"
            heightSize="24px"
            position="-548px -109px"
          />
          <input type="text" placeholder="Tìm kiếm" />
        </SearchInput>
        <SearchButton>
          <span>Tìm ngay</span>
          <BackgroundImageStatic
            className="mobile-search-icon"
            widthSize="20px"
            heightSize="20px"
            position="-550px -109px"
          />
        </SearchButton>
      </SearchInner>
    </SearchWrapper>
  );
};

export default HeaderSearch;
