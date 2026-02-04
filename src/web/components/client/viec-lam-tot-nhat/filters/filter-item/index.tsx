import React from 'react';
import { RecordFilterItem } from '../../client';
import Image from 'next/image';
import {
  FilterConfigItem,
  FiltersData
} from '@/app/(listing)/viec-lam-tot-nhat/page';

interface FilterItemProps {
  item: FiltersData;
  filterConfig: FilterConfigItem;
  recordFilter: RecordFilterItem;
  handleClick: (item: FiltersData, input: string) => void;
  locationLabel: string;
  jobTypeLabel: string;
}

const FilterItem: React.FC<FilterItemProps> = ({
  handleClick,
  item,
  filterConfig,
  recordFilter,
  locationLabel,
  jobTypeLabel
}) => {
  const renderContent = (field: string) => {
    switch (field) {
      case 'city_id':
        return (
          <>
            <Image src={'/icons/location.svg'} width={20} height={20} alt="" />
            <p className="text-[14px] leading-[20px] text-[#646464] hidden lg:block ml-[2px]">
              Địa điểm:
            </p>
            <p className="text-[14px] leading-[20px]">
              {locationLabel ? locationLabel : 'Toàn quốc'}
            </p>
          </>
        );
      case 'job_type':
        return (
          <>
            <Image src={'/icons/24/person.svg'} width={20} height={20} alt="" />
            <p className="text-[14px] leading-[20px] text-[#646464] hidden lg:block ml-[2px]">
              Ngành nghề:
            </p>
            <p className="text-[14px] leading-[20px]">
              {jobTypeLabel ? jobTypeLabel : 'Tất cả'}
            </p>
          </>
        );

      default:
        break;
    }
  };
  return (
    <div
      className="flex items-center justify-between px-4 py-2 rounded-lg w-[160px] lg:w-[280px] border border-solid border-[#ECEDEF] select-none cursor-pointer"
      onClick={() => handleClick(item, item.input)}
    >
      <div className="flex gap-1 items-center ">
        {renderContent(item.field)}
      </div>
      <Image src={'/icons/chevron-down.svg'} width={16} height={16} alt="" />
    </div>
  );
};

export default FilterItem;
