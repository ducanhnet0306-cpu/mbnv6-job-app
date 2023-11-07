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
    keyListSearch,
    setCheck,
    isHaveInput,
    isListing,
    selectFindingItem,
    valueInput
  } = props;

  // /** Effect */

  /** Function */
  const handleClick = value => {
    setCheck(false);
    selectFindingItem({ id: 0, name: value });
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
                {keyListSearch.map((key, index) => (
                  <ItemSearch key={index} onClick={() => handleClick(key)}>
                    {key.name}
                  </ItemSearch>
                ))}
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

          {/* {keyListSearch.length > 0 && (
            <ItemSearchContainer>
              <h3>Nhiều người cũng tìm</h3>
              <>
                {keyListSearch.map((key, index) => (
                  <ItemSearch key={index} onClick={() => handleClick(key)}>
                    {key.name}
                  </ItemSearch>
                ))}
              </>
            </ItemSearchContainer>
          )} */}
        </>
      )}
    </SearchContainer>
  );
};

export default SearchDetail;
