import HeaderSearch from "./header-search"
import { Wrapper, HomeList, PostingWrapper } from "./style";


const HeaderBot = (props) => {
  const { listPopular, layoutConfig, authorized, resultFilter, self, categoryConfig } = props;
  return (
    <Wrapper>
      <HomeList />
      <HeaderSearch
        listPopular={listPopular}
        layoutConfig={layoutConfig}
        authorized={authorized}
        resultFilter={resultFilter}
        self={self}
        categoryConfig={categoryConfig}
      />
      <PostingWrapper />
    </Wrapper>
  );
};

export default HeaderBot;
