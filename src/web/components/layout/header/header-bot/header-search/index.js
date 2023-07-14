import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import SearchDetail from "./search-detail";
import {
  DropdownSearch,
  Input,
  ButtonClose,
  ButtonSearch,
  HeaderSearchWrapper,
  InputWrapper,
  ButtonArrow,
  ButtonSave
} from "./style";
import { Resources, Constant } from "resources";
import { storage } from "browser/storage";
import { useKeyPress } from "./useKeyPress";
import {
  bodyOverflow,
  convertObjectToParam,
  convertObjectToObjectByID,
  handleOutSideClickMenu
} from "utils/common";
import { useAppContext } from "hooks";

const HeaderSearch = props => {
  const {
    listPopular,
    layoutConfig,
    authorized,
    resultFilter,
    self,
    categoryConfig
  } = props;
  const {
    state: { common: isMobile }
  } = useAppContext();
  const router = useRouter();

  const isEstate = false// layoutConfig.isPage == Constant.isPage.estate;
  const isListing = false// layoutConfig.isPage == Constant.isPage.listing;

  let funcTimeout;
  /* Estate */
  const navRef = useRef(null);
  const [dropdownCheck, dropdownCheckShow] = handleOutSideClickMenu(
    navRef,
    false
  );

  const [check, checkShow] = useState(false);
  const [openBtnArrow, setOpenBtnArrow] = useState(false);
  const [valueInput, setValueInput] = useState(
    resultFilter?.filters?.q?.value || ""
  );
  const [oldValueInput, setOldValueInput] = useState("");
  const [catID, setCatID] = useState(isEstate ? 169 : 0);
  const [listRecent, setListRecent] = useState([]);
  const [listSaveSearch, setListSaveSearch] = useState([]);
  const inputSearchRef = useRef(null);
  const [selected, setSelected] = useState("");
  const downPress = useKeyPress("ArrowDown", inputSearchRef);
  const upPress = useKeyPress("ArrowUp", inputSearchRef);
  const [cursor, setCursor] = useState(0);
  const [keyWordListGA, setKeyWordListGA] = useState([]);

  /* Search with keywords */

  const [listFind, setListFind] = useState([]);
  const [isSave, setIsSave] = useState(true);
  const [saveSearchID, setSaveSearchID] = useState("");

  const findWithKeyWord = async q => {
    let category_id = 0;
    if (q === "") {
      setListFind([...listRecent]);
      return;
    }
    if (isEstate) {
      category_id = 33;
    } else if (resultFilter.filters && "category_id" in resultFilter.filters) {
      category_id = resultFilter.filters.category_id.id;
    }

    const resp = {}; // await searchApi.getSuggest({ category_id, q });
    if (resp.success == true) {
      if (resp.response) {
        setListFind([...resp.response]);
        return resp;
      }
    }
    return null;
  };

  /* Input onChange Event */
  const handleInputChange = e => {
    setSelected(null);
    setCursor(-1);
    setValueInput(e.target.value);
  };

  useEffect(() => {
    setIsSave(true);
  }, [router]);

  // Stop dispatch action when typing
  useEffect(() => {
    const delayTyping = setTimeout(() => {
      findWithKeyWord(valueInput);
    }, 300);

    return () => clearTimeout(delayTyping);
  }, [valueInput, catID]);

  /* Overflow hidden when click search*/
  useEffect(() => {
    if (isMobile) {
      bodyOverflow(check || dropdownCheck);
    }
  }, [check, dropdownCheck]);
  /* End Overflow hidden */
  const handleBtnArrowClick = () => {
    checkShow(false);
    setOpenBtnArrow(false);
    setValueInput(oldValueInput);
    if (isMobile && dropdownCheck) {
      dropdownCheckShow(false);
    }
  };

  const handleFocusInput = () => {
    setOldValueInput(inputSearchRef.current.value);
    checkShow(true);
    setOpenBtnArrow(true);
    getRecentSearches();
  };

  const handleBlurInput = () => {
    setTimeout(() => {
      checkShow(false);
    }, 1000);
  };

  const getRecentSearches = () => {
    let recents = storage.getCache("recent_searches");
    if (!recents || typeof recents != "object") {
      recents = [];
    }
    if (recents && recents.length > 0) {
      let items = [];
      recents.forEach(item => {
        if (typeof item === "object") {
          if (!item.id) item.id = Math.random();
          items.push(item);
        }
      });
      setListRecent([...items]);
      if (valueInput === "") {
        setListFind([...items]);
      }
      return items;
    }
    return [];
  };

  const setRecentSearches = v => {
    if (!v || !v.name || v.name === "") return;
    const obj = { ...v };
    if (!obj.id) obj.id = Math.random();
    obj.name = obj.name.replace(/<[^>]*>?/gm, "");
    let recents = getRecentSearches();
    if (recents.find(e => e.name === obj.name) === undefined) {
      if (recents.length >= 5) {
        recents.pop();
      }
      recents.unshift(obj);
    } else {
      recents.sort(function (x, y) {
        return x.name == obj.name ? -1 : y.name == obj.name ? 1 : 0;
      });
    }
    storage.setCache("recent_searches", recents);
    setListRecent([...recents]);
  };

  const handleBtnCloseClick = () => {
    clearTimeout(funcTimeout);
    setValueInput("");
    setSelected(null);
    inputSearchRef.current.focus();
  };

  const handleBtnSearchClick = () => {
    let keyword = valueInput;
    if (selected) {
      setRecentSearches(selected);
      if (selected.url) {
        location.href = selected.url;
        return;
      } else {
        keyword = selected.name;
      }
    }
    keyword = (keyword ?? "").trim();
    const obj = { id: 0, name: keyword };
    setRecentSearches(obj);
    selectFindingItem(obj);
  };

  useEffect(() => {
    setValueInput(resultFilter?.filters?.q?.value || "");
  }, [resultFilter]);

  /* Save Searches */

  const handleSaveSearches = async () => {
    if (resultFilter.filters) {
      let filtersTemp = {};
      filtersTemp.query = convertObjectToObjectByID({
        ...resultFilter.filters
      });
      filtersTemp.query["q"] = valueInput;
      filtersTemp.query.path =
        resultFilter.url + (resultFilter.query ? `?${resultFilter.query}` : "");

      if (isSave) {
        let res = {}; // await searchApi.saveSearch(filtersTemp);
        if (res.success) {
          setIsSave(false);
          setSaveSearchID(res.response.id);
          toast.success(res.response.message);
        } else {
          toast.error(res.error.message);
        }
      } else {
        if (saveSearchID != "") {
          let res = {}; //await savedSearchApi.deleteSavedSearch(saveSearchID);
          if (res.success) {
            setIsSave(true);
            toast.success(res.response.message);
          } else {
            toast.error(res.error.message);
          }
        }
      }
    }
  };

  /* get Value from selected */
  const selectFindingItem = async item => {
    if (item.url && item.url !== "") {
      location.href = item.url;
    } else {
      let filter = { subcategory_id: catID };
      if (isListing) {
        filter = convertObjectToObjectByID(resultFilter.filters);
      }
      filter.q = item.name.replace(/<[^>]*>?/gm, "");
      const res = {}; //await filterApi.getFilter({
      //   param: convertObjectToParam(filter)
      // });

      if (res.success) {
        setIsSave(true);
        const result = res.response;
        let url = result.url;
        if (result.query) {
          url += "?" + result.query;
        }
        location.href = url;
      }
    }
    checkShow(false);
    setOpenBtnArrow(false);
  };

  useEffect(() => {
    if (listFind.length && downPress) {
      setCursor(prevState =>
        prevState < listFind.length - 1 ? prevState + 1 : prevState
      );
      setSelected(listFind[cursor + 1]);
    }
  }, [downPress]);

  useEffect(() => {
    if (listFind.length && upPress) {
      setCursor(prevState => (prevState > 0 ? prevState - 1 : prevState));
      setSelected(listFind[cursor - 1]);
    }
  }, [upPress]);

  const handleKeyPress = e => {
    if (e.key === "Enter") {
      handleBtnSearchClick();
    }
  };

  useEffect(() => {
    if (self.id) {
      getSaveSearch(self.id);
    }
  }, [self]);

  const getSaveSearch = async id => {
    const resp = {}; // await savedSearchApi.getSaveSearchSuggest({ id: id });
    if (resp.success) {
      setListSaveSearch(resp.response);
    }
  };

  return (
    <HeaderSearchWrapper check={check} dropdownCheck={dropdownCheck}>
      <InputWrapper check={check}>
        {openBtnArrow && check ? (
          <ButtonArrow onClick={handleBtnArrowClick}>
            <img
              src={`${Resources.icon.staticUrl}/images/icon/20/arrow-1.svg`}
              alt=""
            />
          </ButtonArrow>
        ) : null}
        {/* {isEstate && (
          <CategoryDropdown
            check={check}
            property={property}
            dropdownCheck={dropdownCheck}
            dropdownCheckShow={dropdownCheckShow}
            ismobile={isMobile}
            setOpenBtnArrow={setOpenBtnArrow}
            navRef={navRef}
            setCatID={setCatID}
          />
        )} */}
        <Input
          ref={inputSearchRef}
          check={check}
          dropdownCheck={dropdownCheck}
          onFocus={handleFocusInput}
          onBlur={handleBlurInput}
          onChange={handleInputChange}
          value={valueInput}
          onKeyPress={handleKeyPress}
          isEstate={false}
          isListing={isListing}
          placeholder={isMobile ? "Tìm kiếm" : "Bạn cần tìm gì?"}
          autoComplete="off"
        />
        {isListing && authorized && (
          <ButtonSave isValue={valueInput} onClick={handleSaveSearches}>
            <img
              src={`${Resources.icon.staticUrl}/images/icon/24/save/${
                isSave ? "lineal" : "fill"
              }.svg`}
              alt=""
            />
          </ButtonSave>
        )}
        {valueInput && !dropdownCheck && (
          <ButtonClose onClick={handleBtnCloseClick} />
        )}
        <ButtonSearch
          onClick={handleBtnSearchClick}
          dropdownCheck={dropdownCheck}
          check={check}
        />
      </InputWrapper>
      {check && (
        <DropdownSearch>
          <SearchDetail
            valueInput={valueInput}
            inputIsValue={valueInput}
            listFind={listFind}
            listRecent={listRecent}
            listPopular={listPopular}
            setSelected={setSelected}
            setValueInput={setValueInput}
            cursor={cursor}
            selectFindingItem={selectFindingItem}
            listSaveSearch={listSaveSearch}
            keyWordList={keyWordListGA}
            setKeyWordList={setKeyWordListGA}
            categoryConfig={categoryConfig}
          />
        </DropdownSearch>
      )}
    </HeaderSearchWrapper>
  );
};
export default HeaderSearch;
