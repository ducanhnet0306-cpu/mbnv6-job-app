import { useEffect, useState } from "react";
import styled from "styled-components";
import { Constant, Resources } from "resources";
import { storage } from "browser/storage";
import { useInView } from "react-intersection-observer";
import { getKeywordClick, getKeywordImpressions } from "utils/ga";
import { removeTags } from "utils/common";

const ListBlock = styled.div`
  border-bottom: 1px solid var(--cement-lighter);
  &:last-child {
    border-bottom: unset;
  }
`;

const RecentWrapper = styled.ul`
  padding-left: 0;
  list-style: none;
  margin: 0;
  padding-bottom: 5px;
  display: flex;
  flex-direction: column;
`;

const RecentItemWrapper = styled.li`
  height: 40px;
  position: relative;
  &:hover {
    background-color: var(--cement-lightest);
  }
  p {
    line-height: 40px;
    color: var(--cement-darkest);
    font-size: 15px;
    position: relative;
    padding-left: 36px;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: pointer;
  }
  &:after{
    content: "";
    position: absolute;
    width: 16px;
    height: 16px;
    background: url(${Resources.icon.staticUrl}/images/icon/16/clock/glyph.svg) no-repeat center;
    background-size: cover;
    left: 16px;
    top: 12px;
  }
`;

const RecentBlock = styled(ListBlock)`
  display: ${props => props.inputIsValue ? "none" : "block"};
`

const SaveSearchItemWrapper = styled.li`
  height: 40px;
  position: relative;
  &:hover {
    background-color: var(--cement-lightest);
  }
  span {
    line-height: 40px;
    color: var(--cement-darkest);
    font-size: 14px;
    position: relative;
    padding-left: 36px;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: pointer;
  }
  &:after{
    content: "";
    position: absolute;
    width: 16px;
    height: 16px;
    background: url(${Resources.icon.staticUrl}/images/icon/24/save/fill.svg) no-repeat center;
    background-size: cover;
    left: 16px;
    top: 12px;
  }
`

export const RecentItem = ({ keyword, setValueInput, selectFindingItem }) => {
  const handleClick = () => {
    setValueInput(keyword);
    selectFindingItem({
      filter: { q: keyword }
    })
    let recentSearches = storage.getCache("recent_searches");
    recentSearches.sort((x, y) => { return x == keyword ? -1 : y == keyword ? 1 : 0; });
    storage.setCache("recent_searches", recentSearches);
  }
  return (
    <RecentItemWrapper onClick={handleClick}>
      <p>{keyword}</p>
    </RecentItemWrapper>
  );
};

export const RecentList = ({ items, title, inputIsValue, setValueInput, selectFindingItem }) => {
  return (
    <RecentBlock inputIsValue={inputIsValue}>
      <h3>{title}</h3>
      <RecentWrapper>
        {items.map((item, index) => (
          (typeof item === 'object') && <RecentItem
            key={index}
            keyword={item.name}
            setValueInput={setValueInput}
            selectFindingItem={selectFindingItem}
          />
        ))}
      </RecentWrapper>
    </RecentBlock>
  );
};

export const SaveSearchItem = ({ item, categoryConfig, index, keyWordList, setKeyWordList }) => {
  const { ref, inView } = useInView({
    threshold: 0,
    fallbackInView: true
  });
  const [notGA, setNotGA] = useState(true);

  useEffect(() => {
    if (inView && notGA) {
      let name = removeTags(item.name);
      if (keyWordList.indexOf(name) == -1) {
        setKeyWordList([...keyWordList, name]);
        getKeywordImpressions(name, Constant.ga.keyword.saved, index, item.filter.category_id ?? null, categoryConfig);
        setNotGA(false);
      }
    }
  }, [inView]);

  const onClickHandle = () => {
    let name = removeTags(item.name);
    getKeywordClick(name, Constant.ga.keyword.saved, index, item?.filter?.category_id ?? null, categoryConfig, null)
    location.href = item.url;
  }
  return (
    <SaveSearchItemWrapper ref={ref} onClick={onClickHandle}>
      <span dangerouslySetInnerHTML={{ __html: item.name }} />
    </SaveSearchItemWrapper>
  )
}

export const SaveSearchList = ({ items, categoryConfig, keyWordList, setKeyWordList }) => {
  return (
    <ListBlock>
      <h3>Tìm kiếm đã lưu</h3>
      <RecentWrapper>
        {items.map((item, index) => (
          <SaveSearchItem
            key={item.id ?? index}
            item={item}
            index={index}
            categoryConfig={categoryConfig}
            keyWordList={keyWordList}
            setKeyWordList={setKeyWordList}
          />
        ))}
      </RecentWrapper>
    </ListBlock>
  )
}

const FindWrapper = styled(RecentWrapper)`
  span {
    margin: 0 16px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: block;
  }
`

const FindItemWrapper = styled(RecentItemWrapper)`
  background-color: ${props => props.active ? "var(--cement-lightest)" : "unset"};
  &:after{
    background: url(${Resources.icon.staticUrl}/images/icon/24/search/lineal.svg) no-repeat center;
    background-size: cover;
  }
  cursor: pointer;
  span {
    line-height: 40px;
    text-decoration: none;
    color: var(--cement-darkest);
    font-size: 15px;
    position: relative;
    padding-left: 36px;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  &:hover {
    background-color: var(--cement-lightest);
    span{
      color: var(--default);
    }
  }
`

export const FindItem = ({ item, inputIsValue, setSelected, active, selectFindingItem, keyWordList, setKeyWordList, index, isValue, categoryConfig, valueInput }) => {
  const { ref, inView, entry } = useInView({
    threshold: 0,
    fallbackInView: true
  });

  const [notGA, setNotGA] = useState(true);


  useEffect(() => {
    if (inView && notGA) {
      let name = removeTags(item.name);
      if (keyWordList.indexOf(name) == -1) {
        setKeyWordList([...keyWordList, name]);
        if (isValue) {
          getKeywordImpressions(name, Constant.ga.keyword.new, index, item?.filter?.category_id ?? null, categoryConfig)
        } else {
          getKeywordImpressions(name, Constant.ga.keyword.recent, index)
        }
        setNotGA(false);
      }
    }
  }, [inView]);

  const handleClick = () => {
    let name = removeTags(item.name);
    setSelected(item);
    selectFindingItem(item);
    getKeywordClick(name, isValue ? Constant.ga.keyword.new : Constant.ga.keyword.recent, index, item?.filter?.category_id ?? null, categoryConfig, isValue ? valueInput : null)
  }
  return (
    <FindItemWrapper
      inputIsValue={inputIsValue}
      onClick={handleClick}
      active={active}
    >
      <span data-abc={item.name} dangerouslySetInnerHTML={{ __html: item.name }} ref={ref} />
    </FindItemWrapper>
  );
};

export const FindList = (props) => {
  const {
    items,
    recents,
    valueInput,
    setSelected,
    cursor,
    selectFindingItem,
    keyWordList,
    setKeyWordList,
    categoryConfig
  } = props;
  const has_value = valueInput != "";
  const has_recent = (!has_value && recents && recents.length > 0);
  return (
    <ListBlock>
      <FindWrapper>
        {has_value && <span>Tìm kiếm từ khóa: <b>{valueInput}</b></span>}
        {has_recent && <h3>Tìm kiếm gần đây</h3>}
        {items.map((item, index) => (
          (typeof item === 'object') && <FindItem
            key={item.id === 0 ? index : item.id}
            item={item}
            setSelected={setSelected}
            active={index === cursor}
            selectFindingItem={selectFindingItem}
            keyWordList={keyWordList}
            setKeyWordList={setKeyWordList}
            index={index}
            isValue={has_value}
            categoryConfig={categoryConfig}
            valueInput={valueInput}
          />
        ))}
      </FindWrapper>
    </ListBlock>
  );
};


/* Popular Search */
const PopularWrapper = styled.ul`
  padding-left: 0;
  list-style: none;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  padding: 0 16px;
  padding-bottom: 14px;
`;

const PopularItemWrapper = styled.li`
  margin-top: 10px;
  cursor: pointer;
  margin-right: 10px;
  span {
    display: block;
    text-decoration: none;
    color: var(--cement-dark);
    font-size: 14px;
    font-size: 0.875rem;
    border: 1px solid var(--cement-dark);
    padding: 3px 8px;
    border-radius: 18px;
  }
`;

const PopularItem = ({ item, selectFindingItem, setSelected }) => {
  const handleClick = () => {
    setSelected(item);
    selectFindingItem(item);
  }
  return (
    <PopularItemWrapper onClick={handleClick}>
      <span>{item.name}</span>
    </PopularItemWrapper>
  );
};

export const PopularList = ({ items, title, selectFindingItem, setSelected }) => {
  return (
    <ListBlock>
      {title ? <h3>{title}</h3> : null}
      <PopularWrapper>
        {items.map((item) => (
          <PopularItem
            key={item.id}
            item={item}
            selectFindingItem={selectFindingItem}
            setSelected={setSelected}
          />
        ))}
      </PopularWrapper>
    </ListBlock>
  );
};

