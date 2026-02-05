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
          className="flex-shrink-0 w-[130px] max-lg:w-full rounded-lg  h-10 gap-2 px-4 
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
const LIST_KEY = [
  {
    id: 2796124,
    name: 'Việc làm bán thời gian TP. Thủ Đức - Quận 2 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-2-ho-chi-minh',
    hash_url: 'ed6bcdcc09e04db64fc186cbb8f0acfc',
    filter: {
      id: 2796124,
      category_id: 2581,
      city_id: 30,
      district_id: 367,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-2-ho-chi-minh',
      hash_url: 'ed6bcdcc09e04db64fc186cbb8f0acfc'
    }
  },
  {
    id: 2796126,
    name: 'Việc làm bán thời gian TP. Thủ Đức - Quận 9 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-9-ho-chi-minh',
    hash_url: 'ff7d99560c5ce880d06167b3d2995014',
    filter: {
      id: 2796126,
      category_id: 2581,
      city_id: 30,
      district_id: 374,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-9-ho-chi-minh',
      hash_url: 'ff7d99560c5ce880d06167b3d2995014'
    }
  },
  {
    id: 2796128,
    name: 'Việc làm bán thời gian Quận 4 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-4-ho-chi-minh',
    hash_url: '8facabd1696736390f58d117a5e25da7',
    filter: {
      id: 2796128,
      category_id: 2581,
      city_id: 30,
      district_id: 369,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-4-ho-chi-minh',
      hash_url: '8facabd1696736390f58d117a5e25da7'
    }
  },
  {
    id: 2796125,
    name: 'Việc làm bán thời gian Quận 1 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-1-ho-chi-minh',
    hash_url: '77630a4102cf74dfd92138d71d803c7b',
    filter: {
      id: 2796125,
      category_id: 2581,
      city_id: 30,
      district_id: 363,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-1-ho-chi-minh',
      hash_url: '77630a4102cf74dfd92138d71d803c7b'
    }
  },
  {
    id: 2796132,
    name: 'Việc làm bán thời gian Quận 11 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-11-ho-chi-minh',
    hash_url: '53fac99522bc6a13d587219014c842b8',
    filter: {
      id: 2796132,
      category_id: 2581,
      city_id: 30,
      district_id: 365,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-11-ho-chi-minh',
      hash_url: '53fac99522bc6a13d587219014c842b8'
    }
  },
  {
    id: 2796127,
    name: 'Việc làm bán thời gian Quận 3 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-3-ho-chi-minh',
    hash_url: 'a46121b0b52e4bc237a51760d6813f63',
    filter: {
      id: 2796127,
      category_id: 2581,
      city_id: 30,
      district_id: 368,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-3-ho-chi-minh',
      hash_url: 'a46121b0b52e4bc237a51760d6813f63'
    }
  },
  {
    id: 2796131,
    name: 'Việc làm bán thời gian Quận 7 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-7-ho-chi-minh',
    hash_url: '1a41f84eba1918b746f554ee006f1c15',
    filter: {
      id: 2796131,
      category_id: 2581,
      city_id: 30,
      district_id: 372,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-7-ho-chi-minh',
      hash_url: '1a41f84eba1918b746f554ee006f1c15'
    }
  },
  {
    id: 2796136,
    name: 'Việc làm bán thời gian Quận Tân Phú TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-tan-phu-ho-chi-minh',
    hash_url: '6d3cce2a6cd6db27dafdadba010cb5b1',
    filter: {
      id: 2796136,
      category_id: 2581,
      city_id: 30,
      district_id: 380,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-tan-phu-ho-chi-minh',
      hash_url: '6d3cce2a6cd6db27dafdadba010cb5b1'
    }
  },
  {
    id: 2796123,
    name: 'Việc làm bán thời gian Quận 8 TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-8-ho-chi-minh',
    hash_url: '4e2919324dac1ab8a6ff9f30af45e590',
    filter: {
      id: 2796123,
      category_id: 2581,
      city_id: 30,
      district_id: 373,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-8-ho-chi-minh',
      hash_url: '4e2919324dac1ab8a6ff9f30af45e590'
    }
  },
  {
    id: 2796139,
    name: 'Việc làm bán thời gian Huyện Nhà Bè TP.HCM',
    url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-huyen-nha-be-ho-chi-minh',
    hash_url: '01da450cda745314515bf08a2fefe396',
    filter: {
      id: 2796139,
      category_id: 2581,
      city_id: 30,
      district_id: 362,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-viec-lam-ban-thoi-gian-tai-huyen-nha-be-ho-chi-minh',
      hash_url: '01da450cda745314515bf08a2fefe396'
    }
  },
  {
    id: 2855776,
    name: 'Thợ làm nails Quận Gò Vấp TP.HCM',
    url: '/tim-viec-lam-tho-lam-nails-tai-quan-go-vap-ho-chi-minh',
    hash_url: '892191864a261bc102a0f719cc94ee82',
    filter: {
      id: 2855776,
      category_id: 3067,
      city_id: 30,
      district_id: 377,
      refer_type_id: 0,
      refer_id: 0,
      url: '/tim-viec-lam-tho-lam-nails-tai-quan-go-vap-ho-chi-minh',
      hash_url: '892191864a261bc102a0f719cc94ee82'
    }
  }
];
