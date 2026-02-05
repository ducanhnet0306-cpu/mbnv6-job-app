import React from 'react';
import { RecordFilterItem } from '../../client';
import Image from 'next/image';
import {
  FiltersData,
  JobConfigType
} from '@/app/(listing)/viec-lam-tot-nhat/page';
import { ConfigMap } from '..';

interface FilterItemProps {
  item: FiltersData;
  recordFilter: RecordFilterItem;
  handleClick: (item: FiltersData, input: string) => void;
  citiesConfig: ConfigMap;
  jobConfig?: JobConfigType;
}

interface ContentProps {
  field: string;
  recordFilter: RecordFilterItem;
  citiesConfig: ConfigMap;
  jobConfig?: JobConfigType;
}

const FilterItem: React.FC<FilterItemProps> = ({
  handleClick,
  item,
  recordFilter,
  citiesConfig,
  jobConfig
}) => {
  return (
    <div
      className="flex items-center justify-between px-4 py-2 rounded-lg w-[160px] lg:w-[280px] border border-solid border-[#ECEDEF] select-none cursor-pointer"
      onClick={() => handleClick(item, item.input)}
    >
      <div className="flex gap-1 items-center ">
        <RenderContent
          field={item.field}
          recordFilter={recordFilter}
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
        />
      </div>
      <Image src={'/icons/chevron-down.svg'} width={16} height={16} alt="" />
    </div>
  );
};

export default FilterItem;

const RenderContent = ({
  field,
  recordFilter,
  citiesConfig,
  jobConfig
}: ContentProps) => {
  if (field === 'city_id') {
    const getLabel = (): string => {
      const { city_id = 0, district_id = 0 } = recordFilter;
      if (district_id > 0) return citiesConfig[district_id]?.name;
      if (city_id > 0) return citiesConfig[city_id]?.name;
      return '';
    };
    const label = getLabel();
    return (
      <>
        <Image src={'/icons/location.svg'} width={20} height={20} alt="" />
        <p className="text-[14px] leading-[20px] text-[#646464] hidden lg:block ml-[2px]">
          Địa điểm:
        </p>
        <p className="text-[14px] leading-[20px] overflow-hidden text-ellipsis whitespace-nowrap">
          {label ? label : 'Toàn quốc'}
        </p>
      </>
    );
  }

  if (field === 'job_type') {
    const getLabel = (): string => {
      const { job_type = 0 } = recordFilter;
      if (job_type > 0 && jobConfig) {
        const label = jobConfig['job_types'].find(
          (e: { [key: string]: unknown }) => e.id == job_type
        )?.name;
        if (label) return label;
      }
      return '';
    };
    const label = getLabel();
    return (
      <>
        <Image src={'/icons/24/person.svg'} width={20} height={20} alt="" />
        <p className="text-[14px] leading-[20px] text-[#646464] hidden lg:block ml-[2px]">
          Ngành nghề:
        </p>
        <p className="text-[14px] leading-[20px] overflow-hidden text-ellipsis whitespace-nowrap">
          {label ? label : 'Tất cả'}
        </p>
      </>
    );
  }
};
