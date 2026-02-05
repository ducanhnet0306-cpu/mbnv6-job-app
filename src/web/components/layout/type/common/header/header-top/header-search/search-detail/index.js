import { useAppContext } from '@/context';
import {
  ItemSearch,
  ItemSearchContainer,
  LineHR,
  SearchContainer,
  TitleSearch
} from './style';

const SearchDetail = props => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const {
    setValueInput,
    historyListSearch,
    keyListSearch = [],
    popularSearch = [],
    setCheck,
    isHaveInput,
    isListing,
    selectFindingItem,
    valueInput,
    setActive
  } = props;

  // /** Effect */

  /** Function */
  const handleClick = value => {
    setCheck(false);
    selectFindingItem(value);
    setActive(false);
  };

  return (
    <SearchContainer isListing={isListing}>
      {isHaveInput ? (
        <>
          <ItemSearchContainer>
            {isListing && keyListSearch.length == 0 ? (
              <>
                {!isMobile && (
                  <TitleSearch>
                    Tìm kiếm từ khóa{' '}
                    <span onClick={() => handleClick(valueInput)}>
                      {valueInput}
                    </span>
                  </TitleSearch>
                )}
              </>
            ) : (
              <>
                {keyListSearch?.length > 0 ? (
                  <div className={`w-full ${isListing ? '' : 'px-4'} py-4`}>
                    {keyListSearch.map((key, index) => (
                      <ItemSearch key={index} onClick={() => handleClick(key)}>
                        {key.name}
                      </ItemSearch>
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </ItemSearchContainer>
        </>
      ) : (
        <>
          {/* {historyListSearch && (
            <ItemSearchContainer>
              <h3>Lịch sử tìm kiếm</h3>
              <>
                {historyListSearch.map(history => (
                  <ItemSearch key={history.id} onClick={handleClick}>
                    {history.name}
                  </ItemSearch>
                ))}
              </>
            </ItemSearchContainer>
          )}

          <LineHR /> */}

          {popularSearch.length > 0 && (
            <ItemSearchContainer>
              <h3>Nhiều người cũng tìm</h3>

              <>
                {popularSearch?.length > 0 ? (
                  <div className={`w-full ${isListing ? '' : 'px-4'} pb-4`}>
                    {popularSearch.map((key, index) => (
                      <ItemSearch
                        isListing={isListing}
                        key={index}
                        onClick={() => handleClick(key)}
                      >
                        {key.name}
                      </ItemSearch>
                    ))}
                  </div>
                ) : null}
              </>
            </ItemSearchContainer>
          )}
        </>
      )}
    </SearchContainer>
  );
};

export default SearchDetail;
