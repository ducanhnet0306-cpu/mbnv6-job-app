import { IconContent } from '@/components/common/button/icon/icon-content';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { CitiesConfig } from '@/types/config.types';
import { removeAccents } from '@/utils/common';
import React, { ChangeEvent, FC, useState } from 'react';

type PopupLocationProps = {
  setOpenLocation: Function;
  openDistrict: boolean;
  setOpenDistrict: Function;
  cities: CitiesConfig[];
  onChangeCities: Function;
  value: CitiesConfig;
  setValue: Function;
  setDistricts: Function;
  districts: CitiesConfig[];
  citiesConfig: CitiesConfig;
};

const allDistrictOption = { id: 0, name: 'Tất cả quận/ huyện' };

const PopupLocation: FC<PopupLocationProps> = ({
  setOpenLocation,
  openDistrict,
  setOpenDistrict,
  cities,
  onChangeCities,
  value,
  setValue,
  setDistricts,
  districts,
  citiesConfig
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [districtSearch, setDistrictSearch] = useState(districts);
  const placeholder = openDistrict ? 'Tìm quận huyện' : 'Tìm tỉnh thành';

  const handleClickCity = (city: CitiesConfig) => {
    const districts: CitiesConfig[] = [allDistrictOption];
    const districtIds = citiesConfig[city.id]?.childs || [];
    districtIds.forEach((districtId: string | number) => {
      districts.push(citiesConfig[districtId]);
    });
    setValue({
      city_id: city.id,
      district_id: 0
    });
    setDistricts(districts);
    setDistrictSearch(districts);
    if (city.id > 0) {
      setOpenDistrict(true);
    } else {
      setOpenLocation(false);
    }
  };

  const handleClickDistrict = (district: CitiesConfig) => {
    setValue({ ...value, district_id: district.id });
    setOpenLocation(false);
  };

  const onChangeDistrict = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || '';
    const keyword = removeAccents(value);
    if (keyword) {
      let listFinding = districts.filter(ele => {
        const name = removeAccents(ele.name);
        return name.includes(keyword);
      });
      setDistrictSearch(listFinding);
    } else {
      setDistrictSearch(districts);
    }
  };
  const renderContent = () => (
    <div className="h-[calc(100%-60px)] flex  flex-col items-center gap-4">
      <div className="w-[calc(100%-32px)] flex flex-row border gap-2 rounded border-solid border-[#DADCDF] p-2 pl-4 my-4">
        <IconContent icon="/icons/search-icon.svg" size={20} />
        <input
          className="w-full text-sm max-lg:text-base font-normal outline-none truncate"
          placeholder={placeholder}
          onChange={e => {
            openDistrict ? onChangeDistrict(e) : onChangeCities(e);
          }}
        />
      </div>
      <div className="w-full flex-1 min-h-0 mb-scroll-y pl-4 ">
        {openDistrict ? (
          <>
            {districtSearch?.length > 0 && (
              <>
                {districtSearch.map(district => {
                  const isActive = district.id === value.district_id;
                  return (
                    <div
                      key={district.id}
                      className={`
                        w-full h-12   
                        flex flex-row  items-center justify-between g-[2px] px-4 
                        transition-all duration-200 ease-linear
                        border-b border-solid border-[#ECEDEF]
                        ${isActive ? 'bg-[#F5FCFF] ' : ''}
                      }      
                     `}
                      onClick={() => handleClickDistrict(district)}
                    >
                      <div className="flex flex-col justify-between text-start">
                        <div
                          className={`text-sm font-normal
                         ${isActive ? 'text-[#003A9B]' : 'text-black'}
                        `}
                        >
                          {district.name}
                        </div>
                      </div>

                      {isActive && (
                        <IconContent icon="/icons/tick-blue.svg" size={20} />
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </>
        ) : (
          <>
            {cities?.length > 0 && (
              <>
                {cities.map(city => {
                  const isActive = city.id === value.city_id;
                  return (
                    <div
                      key={city.id}
                      className={`
                        w-full h-12   
                        flex flex-row  items-center justify-between g-[2px] px-4 
                        cursor-pointer
                        transition-all duration-200 ease-linear
                        border-b border-solid border-[#ECEDEF]
                        ${isActive ? 'bg-[#F5FCFF] ' : ''}
                      }      
                     `}
                      onClick={() => handleClickCity(city)}
                    >
                      <div className="flex flex-col justify-between text-start">
                        <div
                          className={`text-sm font-normal group-hover/item-location:text-[#003A9B]
                   
                         ${isActive ? 'text-[#003A9B]' : 'text-black'}
                        `}
                        >
                          {city.name}
                        </div>

                        {city?.merge_city?.name && (
                          <span className="text-xs font-normal text-[#B1B3B5]">
                            {`Nay là ${city?.merge_city?.name}`}
                          </span>
                        )}
                      </div>

                      {isActive && (
                        <IconContent icon="/icons/tick-blue.svg" size={20} />
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <Popup
      headerConfig={{
        title: 'Chọn khu vực',
        hasBack: !!openDistrict,
        onBack: () => {
          setOpenDistrict(false);
        },
        hasClose: !openDistrict
      }}
      isSubModal
      onClose={() => setOpenLocation(false)}
      type={PopupType.subModal}
      height={'100%'}
      open
      body={renderContent()}
      scrollBody={false}
      closeWhenClickOutside={false}
    />
  );
};

export default PopupLocation;
