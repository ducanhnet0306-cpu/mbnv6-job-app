import { IconContent } from '@/components/common/button/icon/icon-content';
import SearchDetail from '@/components/layout/type/common/header/header-top/header-search/search-detail';
import { filterServices, searchServices } from '@/services';
import { CitiesConfig } from '@/types/config.types';
import { PopularSearch } from '@/types/link.types';
import { FilterValues } from '@/types/listing.types';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import LocationSearchV2 from './locationv2';

const limit = 5;
const SearchHome = ({
  citiesConfig,
  popularSearches
}: {
  citiesConfig: CitiesConfig;
  popularSearches: PopularSearch[];
}) => {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [focusSearchText, setFocusSearchText] = useState(false);
  const [listKeyword, setListKeyword] = useState([]);
  const [location, setLocation] = useState({ city_id: 0, district_id: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const debouncing = setTimeout(() => {
      findKeyword(input);
    }, 300);

    return () => clearTimeout(debouncing);
  }, [input]);

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const onFocusInput = () => {
    setFocusSearchText(true);
  };

  const onBlur = () => {
    setTimeout(() => {
      setFocusSearchText(false);
    }, 200);
  };

  const findKeyword = async (q: string) => {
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

  const handleSearch = async (
    item: FilterValues,
    locationData: { city_id: number; district_id: number }
  ) => {
    if (item.url && item.url != '') {
      router.push(item.url);
    } else {
      setLoading(true);
      const locationValue = locationData || location;

      const res = await filterServices.getFilterValues({
        q: input,
        city_id: locationValue?.city_id || 0,
        district_id: locationValue?.district_id || 0
      });
      if (res.success) {
        let url = res.data.url;
        if (res.data.query) {
          url += `?${res.data.query}`;
        }
        router.push(url);
      } else {
        setLocation({ city_id: 0, district_id: 0 });
      }
      setLoading(false);
    }
  };

  return (
    <div className="text-center h-[64px] max-lg:h-auto ">
      <div className="h-full flex items-center gap-4 lg:bg-white rounded-2xl shadow-sm py-3 pr-3 max-lg:p-0  max-lg:flex-col  max-lg:h-auto max-lg:rounded-none max-lg:shadow-none">
        <div className="w-full flex flex-1 min-w-0 max-lg:bg-white rounded-2xl max-lg:h-[45px] max-lg:px-3 max-lg:items-center max-lg:rounded-lg">
          <div className="relative w-full flex flex-col">
            <input
              className="h-full flex-1 px-5 py-3 text-base font-normal outline-none truncate whitespace-nowrap overflow-hidden max-lg:px-0 max-lg:pr-2"
              placeholder="Nhập tên công việc, công ty..."
              value={input}
              onChange={e => handleChangeInput(e)}
              onFocus={onFocusInput}
              onBlur={onBlur}
            />

            {focusSearchText && (
              <div className="absolute flex items-start top-full left-0 w-full z-50 max-lg:w-[calc(100%+153px)] max-lg:left-[-12px]">
                <SearchDetail
                  setValueInput={setInput}
                  historyListSearch={history}
                  keyListSearch={listKeyword}
                  popularSearch={popularSearches}
                  setCheck={setFocusSearchText}
                  isHaveInput={input.length > 0}
                  isListing={false}
                  selectFindingItem={handleSearch}
                  setActive={() => {}}
                />
              </div>
            )}
          </div>
          <div className="flex w-[280px]  h-10 items-center gap-2 px-4 border-l border-solid border-[#E7E7E7] text-sm text-gray-600 max-lg:flex-shrink-0 max-lg:w-[129px] max-lg:px-0 max-lg:h-[22px]">
            <LocationSearchV2
              citiesConfig={citiesConfig}
              value={location}
              setValue={setLocation}
              onSearch={handleSearch}
              loading={loading}
            />
          </div>
        </div>
        <button
          className="flex-shrink-0 w-[130px] lg:max-w-[130px] max-lg:w-full rounded-lg  h-10 gap-2 px-4 
           text-[15px] bg-[--default]  flex items-center max-lg:justify-center
           disabled:cursor-not-allowed disabled:opacity-[0.6] transition-all 
           "
          onClick={() => handleSearch({}, location)}
          disabled={loading}
        >
          <IconContent icon="/icons/search-white.svg" size={20} />
          <span className="text-[--state-white] font-bold text-[15px] max-lg:text-sm ">
            Tìm kiếm
          </span>
        </button>
      </div>
    </div>
  );
};

export default SearchHome;
