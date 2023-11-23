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
  InputWrapper
} from './style';
import Link from 'next/link';
import { Resources } from '@/resources';
import SearchDetail from '@/components/layout/header/header-top/header-search/search-detail';
import { filterServices, searchServices } from '@/services';
import { useAppContext } from '@/context';
import { getPopularSearchs } from './data';

const limit = 5;
const limitForPopularPC = 10;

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
    <HomeSearchWrapper cover={cover} coverMobile={coverMobile}>
      <HomeSearchContent>
        <FilterWrapper>
          <InputWrapper>
            <img src="/icons/search.svg" width={24} height={24} />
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
        </FilterWrapper>

        <Sologan>
          <Link
            href={Resources.pages.createJobseeker}
            className="slogan"
            onClick={pushClickCreateProfileGA}
          >
            {'"Có hồ sơ - Có việc làm"'}
          </Link>{' '}
          <span className="only-pc">
            Tạo hồ sơ ứng viên ngay, chỉ mất vài phút
          </span>
        </Sologan>
      </HomeSearchContent>
    </HomeSearchWrapper>
  );
};

export default HomeSearch;
