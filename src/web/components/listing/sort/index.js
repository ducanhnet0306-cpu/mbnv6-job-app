import React, { useRef, useState } from 'react';
import { SortContent, SortItem, SortListContent, WrapperSort } from './styled';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const SortListing = ({
  sortList,
  sortValue,
  setSortValue,
  getListingBySort = () => {}
}) => {
  const ref = useRef();
  const [openList, setOpenList] = useState(false);

  useOnClickOutside(ref, () => {
    if (openList) {
      setOpenList(false);
    }
  });

  const handleSort = async id => {
    if (id === sortValue) {
      setOpenList(false);
      return;
    }

    setSortValue(id);
    setOpenList(false);
    getListingBySort(id);
  };

  if (sortList.length <= 0) {
    return null;
  }

  return (
    <>
      <WrapperSort>
        <SortContent>
          <span className="label">Sắp xếp theo:</span>
          <div className="name" onClick={() => setOpenList(!openList)}>
            {sortList.find(item => item.id == sortValue)?.name ||
              sortList[0].name}
            <img src="/icons/20/arrow-down-blue.svg" alt="" />
          </div>
        </SortContent>
        {openList && (
          <SortListContent length={sortList.length} ref={ref}>
            {sortList.map(item => {
              return (
                <SortItem
                  key={item.id}
                  onClick={() => handleSort(item.id)}
                  aria-selected={sortValue == item.id}
                >
                  {item.name}
                </SortItem>
              );
            })}
          </SortListContent>
        )}
      </WrapperSort>
    </>
  );
};

export default SortListing;
