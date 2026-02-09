import {
  FilterConfigItem,
  FiltersData
} from '@/app/(listing)/viec-lam-tot-nhat/page';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { RecordFilterItem } from '../../client';

interface GroupItemProps {
  filterConfig: FilterConfigItem;
  recordFilter: RecordFilterItem;
  item: FiltersData;
  onClickSub: (sub: FiltersData) => void;
  cityName: string;
  districtName: string;
}

const GroupItem: React.FC<GroupItemProps> = ({
  item,
  filterConfig,
  recordFilter,
  onClickSub,
  cityName,
  districtName
}) => {
  const [isDisable, setIsDisable] = useState(item.group_name ? false : true);

  useEffect(() => {
    if (item.parent && filterConfig.filters) {
      setIsDisable(cityName ? false : true);
    }
  }, [cityName]);

  const getName = (field: string) => {
    if (field === 'city_id') {
      return cityName;
    }

    if (field === 'district_id') {
      return districtName;
    }
  };

  return (
    <div
      key={item.field}
      className={`flex items-center justify-between pl-4 pr-2 border border-solid border-[#E3E3E5] h-[50px] rounded select-none cursor-pointer relative ${
        isDisable && 'bg-[#F4F3F6] cursor-not-allowed'
      }`}
      onClick={() => {
        if (!isDisable) onClickSub(item);
      }}
    >
      <p
        className={` ${
          getName(item.field)
            ? 'top-[14px] text-xs font-bold leading-[18px] text-[#B1B3B5] left-0 z-[1] select-none pointer-events-none origin-left transition-all duration-200 translate-x-[14px] -translate-y-[12px] absolute'
            : 'top-[25px] text-sm'
        }`}
      >
        {item.label}
        <span className="text-[12px] text-[#BF1D28]">*</span>
      </p>
      {getName(item.field) && (
        <p className="pt-[16px] text-sm">{getName(item.field)}</p>
      )}
      <Image src={'/icons/arrow-right.svg'} alt="" width={24} height={24} />
    </div>
  );
};

export default GroupItem;
