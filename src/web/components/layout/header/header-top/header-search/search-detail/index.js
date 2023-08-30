import {
  ItemSearch,
  ItemSearchContainer,
  LineHR,
  SearchContainer
} from './style';

const SearchDetail = props => {
  const {
    setValueInput,
    historyListSearch,
    keyListSearch,
    setCheck,
    isHaveInput,
    isListing,
    selectFindingItem
  } = props;

  // /** Effect */

  /** Function */
  const handleClick = value => {
    setCheck(false);
    setValueInput(value.name);
    if (isListing) {
      selectFindingItem(value);
    }
  };

  return (
    <SearchContainer isListing={isListing}>
      {isHaveInput ? (
        <>
          <ItemSearchContainer>
            {keyListSearch.map((key, index) => (
              <ItemSearch key={index} onClick={() => handleClick(key)}>
                {key.name}
              </ItemSearch>
            ))}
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
          )} */}

          <LineHR />

          {keyListSearch && (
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
          )}
        </>
      )}
    </SearchContainer>
  );
};

export default SearchDetail;
