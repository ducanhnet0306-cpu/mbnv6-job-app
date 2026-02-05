'use client';

import { useEffect, useMemo, useState, ChangeEvent } from 'react';
import { Container } from '@/components/common';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { removeAccents } from '@/utils/common';
import { LinkJobsPopup, ListingLinkWrapper } from './style';
import ListingLinkItem from '../link/style';
import { LinkItem } from '@/types/link.types';

interface ListingLinkV2Props {
  items?: LinkItem[];
  sortValue: number;
}

const ListingLinkV2: React.FC<ListingLinkV2Props> = ({
  items = [],
  sortValue
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [openPopup, setOpenPopup] = useState<boolean>(false);
  const [listFind, setListFind] = useState<LinkItem[]>([]);

  useEffect(() => {
    setListFind(items);
  }, [items]);

  const onClose = (): void => {
    setOpenPopup(false);
  };

  const search = (e: ChangeEvent<HTMLInputElement>): void => {
    const keyword = removeAccents(e.target.value);

    const listFinding = items.filter(item => {
      const name = removeAccents(item.name);
      return name.includes(keyword);
    });

    setListFind(listFinding);
  };

  const topItems = useMemo<LinkItem[]>(() => {
    const results: LinkItem[] = [];

    if (items.length > 0) {
      results.push(...items.slice(0, 6));
      if (items.length > results.length) {
        results.push({
          id: 0,
          name: 'Tất cả ngành nghề',
          icon_pos: { x: '105', y: '1298' },
          url: ''
        });
      }
    }

    return results;
  }, [items]);

  const itemSlice = topItems.slice(5, 6);
  if (itemSlice?.length > 0 && itemSlice[0].id !== 0) {
    topItems[5] = {
      ...topItems[5],
      className: 'pc'
    };
  }

  return (
    <Container>
      <ListingLinkWrapper>
        {topItems.map(item => (
          <ListingLinkItem
            key={item.id}
            item={item}
            setOpenPopup={setOpenPopup}
            sortValue={sortValue}
          />
        ))}
      </ListingLinkWrapper>

      {openPopup && (
        <Popup
          open
          scrollBody
          width="522px"
          height={!isMobile ? '620px' : undefined}
          onClose={onClose}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          closeWhenClickOutside
          headerConfig={{ title: 'Tất cả ngành nghề' }}
          body={<LinkJobsPopup data={listFind} search={search} />}
        />
      )}
    </Container>
  );
};

export default ListingLinkV2;
