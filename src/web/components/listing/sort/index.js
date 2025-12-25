import { useRef, useState } from 'react';
import {
  EmailTitleWrapper,
  SortContent,
  SortItem,
  SortListContent,
  ToggleEmailWrapper,
  WrapperSort
} from './styled';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { Switch } from '@/components/common/form';
import Image from 'next/image';

const SortListing = ({
  sortList,
  sortValue,
  setSortValue,
  getListingBySort = () => {},
  setToggleEmail,
  activeToggleEmail,
  setActiveToggleEmail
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

  const handleToggle = () => {
    if (activeToggleEmail) {
      setActiveToggleEmail(false);
    } else {
      setToggleEmail(true);
      dataLayer.push({
        event: 'email_collect',
        user_id: self?.id ?? 0,
        page_category_lv1: 'Danh sách tin',
        page_category_lv2: null,
        page_category_lv3: null,
        page_platform: 'Web',
        page_type: 'Item',
        entry_point: 'noti_toggle'
      });
    }
  };

  if (sortList.length <= 0) {
    return null;
  }

  return (
    <>
      <WrapperSort>
        <ToggleEmailWrapper>
          <EmailTitleWrapper>
            <Image
              src="/icons/jingle-bell.gif"
              width={33}
              height={32}
              alt=""
              unoptimized
              priority
            />
            <span>Nhận email tin mới</span>
          </EmailTitleWrapper>

          <Switch
            checked={activeToggleEmail}
            isSmall
            onChange={handleToggle}
            isAutoApply={true}
          />
        </ToggleEmailWrapper>

        <SortContent>
          <span className="label pc-only">Sắp xếp theo:</span>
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
