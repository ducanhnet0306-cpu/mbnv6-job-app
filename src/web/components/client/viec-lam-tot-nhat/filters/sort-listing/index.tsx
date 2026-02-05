import { useOnClickOutside } from '@/hooks/use-click-outside';
import React, { useRef, useState } from 'react';
import { RecordFilterItem } from '../../client';

interface SortListItem {
  id: number;
  name: string;
}

interface SortListingProps {
  sortList?: SortListItem[];
  sortValue: number;
  setSortValue: (value: number) => void;
  recordFilter: RecordFilterItem;
  setRecordFilter: (record: RecordFilterItem) => void;
}

const SortListing: React.FC<SortListingProps> = ({
  sortList = [],
  sortValue,
  setSortValue,
  recordFilter,
  setRecordFilter
}) => {
  const ref = useRef(null);
  const [openList, setOpenList] = useState(false);

  useOnClickOutside(ref, () => {
    if (openList) {
      setOpenList(false);
    }
  });

  const handleSort = async (id: number) => {
    if (id === sortValue) {
      setOpenList(false);
      return;
    }

    setSortValue(id);
    setOpenList(false);
    const temp = { ...recordFilter, job_sort: id };
    setRecordFilter(temp);
  };

  if (sortList.length <= 0) {
    return null;
  }

  return (
    <>
      <div className="flex items-center gap-2 text-sm relative">
        <span className="text-sm pc-only">Sắp xếp theo:</span>
        <div
          className="flex gap-1 text-sm text-[#003A9B] font-semibold"
          onClick={() => setOpenList(!openList)}
        >
          {sortList.find(item => item.id == sortValue)?.name ||
            sortList[0].name}
          <img src="/icons/20/arrow-down-blue.svg" alt="" />
        </div>

        {openList && (
          <div
            className="absolute right-0 top-8 z-50 w-[162px] bg-white rounded-lg shadow-[0_2px_6px_2px_rgba(0,0,0,0.15)] list-none cursor-pointer"
            ref={ref}
          >
            {sortList.map(item => {
              return (
                <div
                  key={item.id}
                  onClick={() => handleSort(item.id)}
                  aria-selected={sortValue == item.id}
                  className="first:rounded-t-lg last:rounded-b-lg px-4 py-2 text-sm font-normal bg-white hover:bg-[#F4F7F9] aria-selected:bg-[#F4F3F6]"
                >
                  {item.name}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default SortListing;
