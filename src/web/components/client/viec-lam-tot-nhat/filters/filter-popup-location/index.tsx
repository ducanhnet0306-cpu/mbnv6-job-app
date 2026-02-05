import React, { useEffect, useState } from 'react';
import { RecordFilterItem } from '../../client';
import { ConfigMap, ConfigNode } from '..';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import {
  FilterConfigItem,
  FiltersData
} from '@/app/(listing)/viec-lam-tot-nhat/page';
import { ModalFooter } from '@/components/listing/filter/modals/style';
import GroupItem from './group-item';
import Image from 'next/image';
import { removeAccents } from '@/utils/common';

interface FilterPopupLocationProps {
  setActive: (active: boolean) => void;
  filterConfig: FilterConfigItem;
  recordFilter: RecordFilterItem;
  setRecordFilter: (record: RecordFilterItem) => void;
  item: FiltersData;
  options: ConfigNode[];
  apiCodeGetData: any;
  getLocationName: (id: number) => void;
}

const getListRender = (item: FiltersData, filters: FilterConfigItem) => {
  let list = [];
  list.push(item);
  if (item.dependents) {
    item.dependents.forEach((id: number) => {
      if (id <= 2 && filters.filters) {
        list.push(filters.filters[id]);
      }
    });
  }
  return list;
};

const FilterPopupLocation: React.FC<FilterPopupLocationProps> = ({
  setActive,
  filterConfig,
  recordFilter,
  setRecordFilter,
  item,
  apiCodeGetData,
  options,
  getLocationName
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [openSubLocation, setOpenSubLocation] = useState(false);
  const [currentSubFilter, setCurrentSubFilter] = useState({} as FiltersData);
  const [listOptions, setListOption] = useState(options);
  const [valueCity, setValueCity] = useState(recordFilter.city_id);
  const [valueDistrict, setValueDistrict] = useState(recordFilter.district_id);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    apiCodeGetData[item.ds.code]({ city_id: valueCity }, currentSubFilter);
  }, [item, currentSubFilter]);

  useEffect(() => {
    if (options) {
      setListOption(options);
    }
  }, [options]);

  const listRender = getListRender(item, filterConfig);

  const onClickSub = (item: FiltersData) => {
    setCurrentSubFilter(item);
    setOpenSubLocation(true);
  };

  const search = (e: React.ChangeEvent<HTMLInputElement>) => {
    const keyword = removeAccents(e.target.value);
    let listing = options.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setInputValue(e.target.value);
    setListOption(listing);
  };

  const onClickOption = (field: string, id: number) => {
    if (field === 'city_id') setValueCity(id);
    if (field === 'district_id') setValueDistrict(id);

    setOpenSubLocation(false);
  };

  const onClickAll = (field: string) => {
    if (field === 'city_id') onReset();
    if (field === 'district_id') setValueDistrict(0);

    setOpenSubLocation(false);
  };

  const onSubmit = () => {
    const newRecord = {
      ...recordFilter,
      city_id: valueCity || 0,
      district_id: valueDistrict || 0
    };

    setRecordFilter(newRecord);
    setActive(false);
  };

  const onReset = () => {
    setValueCity(0);
    setValueDistrict(0);
  };

  const isActiveOptionAll = () => {
    if (currentSubFilter.field === 'city_id') {
      if (!valueCity) return true;
    } else {
      if (!valueDistrict) return true;
    }

    return false;
  };

  const isActiveOption = (id: number) => {
    if (currentSubFilter.field === 'city_id') {
      if (valueCity === id) return true;
    } else {
      if (valueDistrict === id) return true;
    }

    return false;
  };

  const cityName = getLocationName(valueCity) ?? '';
  const districtName = getLocationName(valueDistrict) ?? '';

  return (
    <>
      <Popup
        headerConfig={{ title: 'Địa điểm' }}
        onClose={() => setActive(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        height={isMobile ? '100%' : '620px'}
        open
        closeWhenClickOutside={false}
        body={
          <div className="p-4">
            <h3 className="text-[15px] leading-[22.5px] font-semibold">
              Chọn địa điểm
            </h3>
            <div className="h-full pt-4 flex flex-col gap-2">
              {listRender.map(item => (
                <GroupItem
                  key={item.field}
                  item={item}
                  filterConfig={filterConfig}
                  recordFilter={recordFilter}
                  onClickSub={onClickSub}
                  cityName={cityName}
                  districtName={districtName}
                />
              ))}
            </div>
          </div>
        }
        footer={<ModalFooter onSubmit={onSubmit} onReset={onReset} />}
      />

      {openSubLocation && (
        <Popup
          open
          scrollBody={false}
          headerConfig={{ title: currentSubFilter.label }}
          onClose={() => setOpenSubLocation(false)}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          height={isMobile ? '100%' : '620px'}
          isSubModal={true}
          body={
            <div className="flex flex-col gap-4 overflow-hidden lg:h-[calc(620px-80px)]">
              <div className="relative w-full pt-4 px-4">
                <Image
                  src={'/icons/search-icon.svg'}
                  alt=""
                  width={28}
                  height={28}
                  className="absolute top-[22px] left-[28px] cursor-pointer"
                />

                <input
                  className="w-full h-10 bg-[#FFF] border border-solid border-[#DADCDF] rounded-[4px] text-sm leading-[21px] text-black pl-[48px] pr-[8px] outline-none transition-all duration-100"
                  type="text"
                  placeholder={`Tìm ${currentSubFilter.label.toLowerCase()}`}
                  onChange={search}
                />
              </div>

              <div className="flex flex-col mb-scroll-y">
                {!inputValue && (
                  <div
                    className="flex justify-between items-center gap-1 border-b border-solid border-[#ECEDEF] py-2 px-4 cursor-pointer select-none"
                    onClick={() => onClickAll(currentSubFilter.field)}
                  >
                    <p>Tất cả {currentSubFilter.label.toLowerCase()}</p>
                    {isActiveOptionAll() && (
                      <Image
                        src={'/icons/tick-blue.svg'}
                        alt=""
                        height={16}
                        width={16}
                      />
                    )}
                  </div>
                )}

                {listOptions.map(l => (
                  <div
                    key={l.id}
                    className="flex justify-between items-center gap-1 border-b border-solid border-[#ECEDEF] py-2 px-4 cursor-pointer select-none"
                    onClick={() => onClickOption(currentSubFilter.field, l.id)}
                  >
                    <p>{l.name}</p>
                    {isActiveOption(l.id) && (
                      <Image
                        src={'/icons/tick-blue.svg'}
                        alt=""
                        height={16}
                        width={16}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          }
        />
      )}
    </>
  );
};

export default FilterPopupLocation;
