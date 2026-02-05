import { IconContent } from '@/components/common/button/icon/icon-content';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { CitiesConfig } from '@/types/config.types';
import { removeAccents } from '@/utils/common';
import React, {
  ChangeEvent,
  FC,
  MouseEvent,
  useEffect,
  useRef,
  useState
} from 'react';
import PopupLocation from './popup-location';
import { useAppContext } from '@/context';

type LocationSearchV2Props = {
  citiesConfig: CitiesConfig;
  value: CitiesConfig;
  setValue: Function;
  onSearch: Function;
  loading: boolean;
};

const allCityOption = { id: 0, name: 'Toàn quốc' };

const DISTRICT_PREFIX = 'district_';
const CITY_PREFIX = 'city_';

const LocationSearchV2: FC<LocationSearchV2Props> = ({
  citiesConfig,
  value,
  setValue,
  onSearch,
  loading
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [openLocation, setOpenLocation] = useState(false);
  const [openDistrict, setOpenDistrict] = useState(false);
  const [citiesAll, setCitiesAll] = useState<CitiesConfig[]>([]);
  const [cities, setCities] = useState<CitiesConfig[]>([]);
  const [districts, setDistricts] = useState<CitiesConfig[]>([]);
  const [focusSearchText, setFocusSearchText] = useState(false);
  const [showActiveIcon, setShowActiveIcon] = useState(false);
  const refDropdown = useRef(null);

  useOnClickOutside(refDropdown, () => {
    if (openLocation && !isMobile) {
      setOpenLocation(false);
    }
  });

  useEffect(() => {
    if (citiesConfig) {
      const cities = [allCityOption];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach((cityId: string | number) => {
        cities.push(citiesConfig[cityId]);
      });
      setCities(cities);
      setCitiesAll(cities);
    }
  }, [citiesConfig, openLocation]);

  const onToggleLocation = () => {
    if (loading) {
      return;
    }

    if (isMobile && openLocation) {
      return;
    }
    // Check mở Quận/huyện.
    if (!openLocation && value.city_id > 0) {
      setOpenDistrict(true);
    }

    setOpenLocation(!openLocation);
  };
  const handleClickCity = (city: CitiesConfig) => {
    onSearch({}, { city_id: city.id, district_id: 0 });
  };

  const handleClickDistrict = (
    e: MouseEvent<HTMLDivElement>,
    district: CitiesConfig,
    isFilter: boolean
  ) => {
    e.stopPropagation();
    const params = { city_id: value.city_id, district_id: district.id };
    setValue(params);
    if (isFilter) {
      onSearch({}, params);
    }
  };

  const onChangeCities = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || '';
    const keyword = removeAccents(value);

    if (keyword) {
      let listFinding = citiesAll.filter(ele => {
        const name = removeAccents(ele.name);
        return name.includes(keyword);
      });
      setCities(listFinding);
    } else {
      setCities(citiesAll);
    }
  };

  const onMouseOverCities = (
    e: MouseEvent<HTMLDivElement>,
    city: CitiesConfig
  ) => {
    e.stopPropagation();
    setShowActiveIcon(false);
    const districts: CitiesConfig[] = [];
    const districtIds = citiesConfig[city.id]?.childs || [];
    districtIds.forEach((districtId: string | number) => {
      districts.push(citiesConfig[districtId]);
    });

    setValue({ city_id: city.id, district_id: 0 });
    if (city.id !== 0) {
      setDistricts(districts);
    } else {
      setDistricts([]);
    }
  };

  const onFocusInput = () => {
    setFocusSearchText(true);
  };
  const onBlur = () => {
    setTimeout(() => {
      setFocusSearchText(false);
    }, 200);
  };
  const onMouseLeaveCities = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setShowActiveIcon(true);
  };

  const onMoveLeaveBlockDropdown = (e: MouseEvent<HTMLDivElement>) => {
    if (!!value?.district_id || !!value?.city_id) {
      return;
    }
    setDistricts([]);
    setValue({ city_id: 0, district_id: 0 });
    if (!focusSearchText) {
      setCities(citiesAll);
    }
  };

  const getInputValue = () => {
    if (!citiesConfig || Object.keys(citiesConfig).length === 0) {
      return 'Toàn quốc';
    }

    if (value.city_id === 0) {
      return allCityOption.name;
    }

    if (value.district_id > 0) {
      return citiesConfig[value.district_id]?.name || '';
    }

    if (value.city_id > 0) {
      return citiesConfig[value.city_id]?.name || '';
    }

    return '';
  };

  return (
    <div
      ref={refDropdown}
      className={`relative w-full px-2 flex h-full items-center justify-between cursor-pointer max-lg:px-0 max-lg:pl-2
         ${loading ? 'opacity-60 cursor-not-allowed pointer-events-none' : ''}
        `}
      onClick={onToggleLocation}
    >
      <div className=" flex gap-1 items-center">
        <IconContent icon="/icons/16/location-black.svg" size={20} />
        <span className="flex-1 line-clamp-1 text-base max-lg:text-xs font-normal text-start">
          {getInputValue()}
        </span>
      </div>
      <IconContent icon="/icons/chevron-down.svg" size={20} />

      {openLocation && !isMobile && (
        <div
          className="absolute flex items-start z-50
         top-[62px] right-[-30px] max-lg:hidden
           "
          onClick={e => e.stopPropagation()}
          onMouseLeave={e => onMoveLeaveBlockDropdown(e)}
        >
          <div className="w-[680px] h-[480px] bg-white rounded-2xl shadow-lg flex flex-1  pb-2 pt-4">
            <div className="w-1/2 flex flex-col gap-4 px-4 h-full">
              <div className="w-full flex flex-row border gap-2 rounded border-solid border-[#DADCDF] p-2 pl-4">
                <IconContent icon="/icons/search-icon.svg" size={20} />
                <input
                  className="w-full text-sm max-lg:text-base font-normal outline-none truncate"
                  placeholder="Tìm tỉnh thành"
                  onChange={e => onChangeCities(e)}
                  onFocus={onFocusInput}
                  onBlur={onBlur}
                />
              </div>

              <div className="flex-1 min-h-0 mb-scroll-y">
                {cities.map(city => {
                  const isActive = city.id === value.city_id;
                  return (
                    <div
                      key={city.id}
                      id={CITY_PREFIX + city.id}
                      className={`
                        w-full h-12   
                        flex flex-row  items-center justify-between g-[2px]
                           px-4 
                        group/item-location hover:bg-[#F5FCFF]  
                        cursor-pointer
                        transition-all duration-200 ease-linear
                        border-b border-solid border-[#ECEDEF]
                        ${isActive ? 'bg-[#F5FCFF] ' : ''}
                      }
  `}
                      onMouseOver={e => onMouseOverCities(e, city)}
                      onMouseLeave={e => onMouseLeaveCities(e)}
                      onClick={() => setShowActiveIcon(true)}
                    >
                      <div className="flex flex-col justify-between text-start">
                        <div
                          className={`text-sm font-normal group-hover/item-location:text-[#003A9B]
                          hover:underline hover:decoration-skip-ink-none
                         ${isActive ? 'text-[#003A9B]' : 'text-black'}
                        `}
                          onClick={() => handleClickCity(city)}
                        >
                          {city.name}
                        </div>

                        {city?.merge_city?.name && (
                          <span className="text-xs font-normal text-[#B1B3B5]">
                            {`Nay là ${city?.merge_city?.name}`}
                          </span>
                        )}
                      </div>

                      {isActive && (city.id != 0 ? showActiveIcon : true) && (
                        <IconContent icon="/icons/tick-blue.svg" size={20} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="w-1/2 border-l  border-solid border-[#E7E7E7] flex flex-col  px-4 ">
              <h3 className=" font-bold mb-[29px] text-base leading-[20px] text-[#212325] pb-[9px] border-b border-solid border-[#ECEDEF] ">
                Chọn quận huyện
              </h3>
              <div className=" flex-1 min-h-0 mb-scroll-y">
                {districts?.length > 0 ? (
                  <>
                    {districts.map(district => {
                      const isActive = district.id === value.district_id;
                      return (
                        <div
                          key={district.id}
                          id={DISTRICT_PREFIX + district.id}
                          className={`w-full h-12
                          flex flex-row  items-center justify-between g-[2px]
                          px-4 
                          group/item-location hover:bg-[#F5FCFF] 
                          cursor-pointer
                          transition-all duration-200 ease-linear 
                          border-b border-solid border-[#ECEDEF]
                          ${isActive ? 'bg-[#F5FCFF] ' : ''}
                        }`}
                          onClick={e => handleClickDistrict(e, district, false)}
                        >
                          <div
                            className={`text-sm font-normal group-hover/item-location:text-[#003A9B]
                          hover:underline hover:decoration-skip-ink-none
                         ${isActive ? 'text-[#003A9B]' : 'text-black'}
                        `}
                            onClick={e =>
                              handleClickDistrict(e, district, true)
                            }
                          >
                            {district.name}
                          </div>
                          {isActive && (
                            <IconContent
                              icon="/icons/tick-blue.svg"
                              size={20}
                            />
                          )}
                        </div>
                      );
                    })}
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col gap-4 items-center justify-center text-center">
                    <img src={'/images/home-search/location.png'} alt="" />
                    <span className="text-[#B1B3B5]">
                      Hãy chọn 1 Tỉnh/Thành phố cụ thể
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {openLocation && isMobile && (
        <PopupLocation
          setOpenLocation={setOpenLocation}
          openDistrict={openDistrict}
          setOpenDistrict={setOpenDistrict}
          cities={cities}
          onChangeCities={onChangeCities}
          value={value}
          setValue={setValue}
          setDistricts={setDistricts}
          districts={districts}
          citiesConfig={citiesConfig}
        />
      )}
    </div>
  );
};

export default LocationSearchV2;
