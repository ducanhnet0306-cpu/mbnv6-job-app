import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  HomeSearchContent,
  HomeSearchWrapper,
  FilterWrapper,
  Input,
  Location,
  SearchButton,
  Sologan,
  InputWrapper,
  TitleHome,
  ComboInput,
  Popular,
  PopularWrapper,
  ItemPopularWrapper,
  ItemPopular
} from './style';
import { filterServices, searchServices } from '@/services';
import { useAppContext } from '@/context';
import { getPopularSearchs } from './data';
import Slider from 'react-slick';
import SearchDetail from '@/components/layout/type/common/header/header-top/header-search/search-detail';

const limit = 5;
const limitForPopularPC = 10;

const slideSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 4,
  slidesToScroll: 1,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 767,
      settings: {
        arrows: false,
        slidesToShow: 2,
        slidesToScroll: 1
      }
    }
  ]
};

const HomeSearch = ({ cover, coverMobile, citiesConfig }) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [input, setInput] = useState('');
  const [isHaveInput, setIsHaveInput] = useState(false);
  const [check, setCheck] = useState(false);
  const [listKeyword, setListKeyword] = useState([]);
  const [cityId, setCityId] = useState(0);
  const [districtId, setDistrictId] = useState(0);
  const [popularSearch, setPopularSearch] = useState([]);
  const [popularItem, setPopularItem] = useState([]);

  //** Effect */
  useEffect(() => {
    if (input) {
      setIsHaveInput(true);
    } else {
      setIsHaveInput(false);
    }
  }, [input]);

  useEffect(() => {
    const debouncing = setTimeout(() => {
      findKeyword(input);
    }, 300);

    return () => clearTimeout(debouncing);
  }, [input]);

  useEffect(() => {
    const popular = getPopularSearchs(isMobile ? limit : limitForPopularPC);
    setPopularSearch(popular);
  }, [isMobile]);

  useEffect(() => {
    if (popularSearch.length > 0) {
      if (popularSearch.length > limit) {
        setPopularItem(popularSearch.slice(0, limit));
      } else {
        setPopularItem(popularSearch);
      }
    }
  }, [popularSearch]);

  //** Function */
  const onFocusInput = () => {
    setCheck(true);
  };

  const onBlur = () => {
    setTimeout(() => {
      setCheck(false);
    }, 200);
  };

  const findKeyword = async q => {
    if (q == '') {
      return;
    }
    const resp = await searchServices.getSuggests({ q: q, limit: limit });
    if (resp.success) {
      if (resp.data) {
        setListKeyword(resp.data);
        return resp;
      }
    }
    return null;
  };

  const handleChangeInput = e => {
    setInput(e.target.value);
  };

  const handleSearch = async item => {
    if (item.url && item.url != '') {
      router.push(item.url);
    } else {
      const res = await filterServices.getFilterValues({
        q: input,
        city_id: cityId,
        district_id: districtId
      });
      if (res.success) {
        let url = res.data.url;
        if (res.data.query) {
          url += `?${res.data.query}`;
        }

        router.push(url);
      }
    }
  };

  return (
    <div>
      <HomeSearchWrapper cover={cover} coverMobile={cover}>
        {!isMobile && (
          <HomeSearchContent>
            <TitleHome>
              <h1 className="sub-title">
                Việc tìm đúng người <br />
                <span className="title">Người tìm đúng việc</span>
              </h1>
            </TitleHome>
            <FilterWrapper>
              <ComboInput>
                <InputWrapper>
                  <img
                    src="/icons/search-blue.svg"
                    width={20}
                    height={20}
                    alt="search-icon"
                  />
                  <Input
                    placeholder="Nhập tên công việc, công ty..."
                    value={input}
                    onChange={e => handleChangeInput(e)}
                    onFocus={onFocusInput}
                    onBlur={onBlur}
                  />

                  {check && (
                    <>
                      <SearchDetail
                        setValueInput={setInput}
                        historyListSearch={history}
                        keyListSearch={listKeyword}
                        popularSearch={popularSearch}
                        setCheck={setCheck}
                        isHaveInput={isHaveInput}
                        isListing={false}
                        selectFindingItem={handleSearch}
                        setActive={() => {}}
                      />
                    </>
                  )}
                </InputWrapper>

                <InputWrapper>
                  <Location
                    citiesConfig={citiesConfig}
                    setCityId={setCityId}
                    setDistrictId={setDistrictId}
                  />
                </InputWrapper>

                <SearchButton onClick={handleSearch}>Tìm ngay</SearchButton>
              </ComboInput>

              <Popular>
                <span className="title">Tìm kiếm nhiều nhất hôm nay:</span>

                {popularItem.length > 0 && (
                  <PopularWrapper>
                    <Slider {...slideSettings}>
                      {popularItem.map((item, index) => (
                        <ItemPopularWrapper
                          key={index}
                          onClick={() => router.push(item.url)}
                        >
                          <img src="/icons/dash-icon.svg" alt="" />
                          <ItemPopular>{item.name}</ItemPopular>
                        </ItemPopularWrapper>
                      ))}
                    </Slider>
                  </PopularWrapper>
                )}
              </Popular>
            </FilterWrapper>
          </HomeSearchContent>
        )}
      </HomeSearchWrapper>

      {isMobile && (
        <HomeSearchContent>
          <TitleHome>
            <h1 className="sub-title">
              Việc tìm đúng người <br />
              <span className="title">Người tìm đúng việc</span>
            </h1>
          </TitleHome>
          <FilterWrapper>
            <ComboInput>
              <InputWrapper>
                <img
                  src="/icons/search-blue.svg"
                  width={20}
                  height={20}
                  alt="search-icon"
                />
                <Input
                  placeholder="Nhập tên công việc, công ty..."
                  value={input}
                  onChange={e => handleChangeInput(e)}
                  onFocus={onFocusInput}
                  onBlur={onBlur}
                />

                {check && (
                  <>
                    <SearchDetail
                      setValueInput={setInput}
                      historyListSearch={history}
                      keyListSearch={listKeyword}
                      popularSearch={popularSearch}
                      setCheck={setCheck}
                      isHaveInput={isHaveInput}
                      isListing={false}
                      selectFindingItem={handleSearch}
                      setActive={() => {}}
                    />
                  </>
                )}
              </InputWrapper>

              <InputWrapper>
                <Location
                  citiesConfig={citiesConfig}
                  setCityId={setCityId}
                  setDistrictId={setDistrictId}
                />
              </InputWrapper>

              <SearchButton onClick={handleSearch}>Tìm ngay</SearchButton>
            </ComboInput>

            <Popular>
              <span className="title">Tìm kiếm nhiều nhất hôm nay:</span>

              {popularItem.length > 0 && (
                <PopularWrapper>
                  <Slider {...slideSettings}>
                    {popularItem.map((item, index) => (
                      <ItemPopularWrapper
                        key={index}
                        onClick={() => router.push(item.url)}
                      >
                        <img src="/icons/dash-icon.svg" alt="" />
                        <ItemPopular>{item.name}</ItemPopular>
                      </ItemPopularWrapper>
                    ))}
                  </Slider>
                </PopularWrapper>
              )}
            </Popular>
          </FilterWrapper>
        </HomeSearchContent>
      )}
    </div>
  );
};

export default HomeSearch;
