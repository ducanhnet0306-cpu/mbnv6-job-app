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
import { searchServices } from '@/services';

const limit = 6;

const HomeSearch = ({ cover, coverMobile, citiesConfig }) => {
  const router = useRouter();

  const [input, setInput] = useState('');
  const [isHaveInput, setIsHaveInput] = useState(false);
  const [check, setCheck] = useState(false);
  const [listKeyword, setListKeyword] = useState([]);
  const [cityId, setCityId] = useState();
  const [districtId, setDistrictId] = useState();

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
    let params = {};
  }, []);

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

  const handleSearch = () => {
    router.push(
      `${Resources.pages.listing}?q=${input}&city_id=${cityId}&district_id=${districtId}`
    );
  };

  return (
    <HomeSearchWrapper cover={cover} coverMobile={coverMobile}>
      <HomeSearchContent>
        <FilterWrapper>
          <InputWrapper>
            <img src="/icons/search-icon.svg" width={24} height={24} />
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
                  setCheck={setCheck}
                  isHaveInput={isHaveInput}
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
          <Link href={Resources.pages.candidates} className="slogan">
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
