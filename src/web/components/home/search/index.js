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
import Link from 'next/link';
import { Resources } from '@/resources';
import SearchDetail from '@/components/layout/header/header-top/header-search/search-detail';
import { filterServices, searchServices } from '@/services';
import { useAppContext } from '@/context';
import { getPopularSearchs } from './data';
import Slider from 'react-slick';

const limit = 5;
const limitForPopularPC = 10;

const slideSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 6,
  slidesToScroll: 6,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        arrows: false,
        swipe: true,
        slidesToShow: 3,
        slidesToScroll: 3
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

  const pushClickCreateProfileGA = () => {
    dataLayer.push({
      event: 'click_create_profile'
    });
  };

  return (
    <div>
      <HomeSearchWrapper cover={cover} coverMobile={cover}>
        <HomeSearchContent className="pc-only">
          <TitleHome>
            <span className="sub-title">Việc tìm đúng người</span>
            <span className="title">Người tìm đúng việc</span>
          </TitleHome>
          <FilterWrapper>
            <ComboInput>
              <InputWrapper>
                <img src="/icons/search-blue.svg" width={20} height={20} />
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
                        <img src="/icons/dash-icon.svg" />
                        <ItemPopular>{item.name}</ItemPopular>
                      </ItemPopularWrapper>
                    ))}
                  </Slider>
                </PopularWrapper>
              )}
            </Popular>
          </FilterWrapper>
        </HomeSearchContent>
      </HomeSearchWrapper>

      <HomeSearchContent className="mobile-only">
        <TitleHome>
          <span className="sub-title">Việc tìm đúng người</span>
          <span className="title">Người tìm đúng việc</span>
        </TitleHome>
        <FilterWrapper>
          <ComboInput>
            <InputWrapper>
              <img src="/icons/search-blue.svg" width={20} height={20} />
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
                      <img src="/icons/dash-icon.svg" />
                      <ItemPopular>{item.name}</ItemPopular>
                    </ItemPopularWrapper>
                  ))}
                </Slider>
              </PopularWrapper>
            )}
          </Popular>
        </FilterWrapper>
      </HomeSearchContent>
    </div>
  );
};

export default HomeSearch;
