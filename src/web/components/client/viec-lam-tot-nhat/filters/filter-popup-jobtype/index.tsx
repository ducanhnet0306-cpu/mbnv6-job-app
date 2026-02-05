import Popup, { PopupType } from '@/components/common/popup';
import React, { useEffect, useState } from 'react';
import { RecordFilterItem } from '../../client';
import { FiltersData } from '@/app/(listing)/viec-lam-tot-nhat/page';
import { ConfigNode } from '..';
import { useAppContext } from '@/context';
import Image from 'next/image';
import { removeAccents } from '@/utils/common';

interface FilterPopupJobTypeProps {
  setActive: (active: boolean) => void;
  recordFilter: RecordFilterItem;
  setRecordFilter: (record: RecordFilterItem) => void;
  item: FiltersData;
  options: ConfigNode[];
  apiCodeGetData: any;
}

const FilterPopupJobType: React.FC<FilterPopupJobTypeProps> = ({
  setActive,
  apiCodeGetData,
  options,
  recordFilter,
  setRecordFilter,
  item
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [listOptions, setListOption] = useState(options);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    apiCodeGetData[item.ds.code]({ category_id: 2, subcategory_id: 3 }, item);
  }, [item]);

  useEffect(() => {
    if (options) {
      setListOption(options);
    }
  }, [options]);

  const onClickOption = (id: number) => {
    const temp = { ...recordFilter, job_type: id };
    setRecordFilter(temp);
    setActive(false);
  };

  const isActiveOptionAll = () => {
    if (!recordFilter.job_type) return true;

    return false;
  };

  const isActiveOption = (id: number) => {
    if (recordFilter.job_type === id) return true;

    return false;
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

  return (
    <Popup
      headerConfig={{ title: 'Ngành nghề' }}
      onClose={() => setActive(false)}
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      height={isMobile ? '100%' : '620px'}
      open
      closeWhenClickOutside={false}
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
              placeholder={`Tìm ngành nghề`}
              onChange={search}
            />
          </div>

          <div className="flex flex-col mb-scroll-y">
            {!inputValue && (
              <div
                className="flex justify-between items-center gap-1 border-b border-solid border-[#ECEDEF] py-2 px-4 cursor-pointer select-none"
                onClick={() => onClickOption(0)}
              >
                <p>Tất cả ngành nghề</p>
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
                onClick={() => onClickOption(l.id)}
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
  );
};

export default FilterPopupJobType;
