import { FindList, PopularList, SaveSearchList } from "./style";

const SearchDetail = (props) => {
  const {
    listRecent,
    listFind,
    listPopular,
    listSaveSearch,
    valueInput,
    setSelected,
    cursor,
    selectFindingItem,
    keyWordList,
    setKeyWordList,
    categoryConfig
  } = props;

  return (
    <>
      <FindList
        items={listFind}
        recents={listRecent}
        setSelected={setSelected}
        cursor={cursor}
        valueInput={valueInput}
        selectFindingItem={selectFindingItem}
        keyWordList={keyWordList}
        setKeyWordList={setKeyWordList}
        categoryConfig={categoryConfig}
      />
      {listSaveSearch && listSaveSearch.length > 0 ? (
        <SaveSearchList
          items={listSaveSearch}
          categoryConfig={categoryConfig}
          keyWordList={keyWordList}
          setKeyWordList={setKeyWordList}
        />
      ) : null}
      {listPopular && listPopular.length > 0 ? (
        <PopularList
          items={listPopular}
          title="Tìm kiếm phổ biến"
          selectFindingItem={selectFindingItem}
          setSelected={setSelected}
          categoryConfig={categoryConfig}
        />
      ) : null}
    </>
  );
};

export default SearchDetail;
