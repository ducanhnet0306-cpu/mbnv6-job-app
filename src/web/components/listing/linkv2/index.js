import { LinkJobsPopup, ListingLinkWrapper } from './style';
import { Container } from '@/components/common';
import { ListingLinkItem } from '../link/style';
import { useEffect, useMemo, useState } from 'react';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { removeAccents } from '@/utils/common';

const ListingLinkV2 = ({ items = [], sortValue, setSortValue }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [openPopup, setOpenPopup] = useState(false);
  const [listFind, setListFind] = useState([]);

  useEffect(() => {
    if (items) {
      setListFind(items);
    }
  }, [items]);

  const onClose = () => {
    setOpenPopup(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = items.filter(e => {
      const name = removeAccents(e.name);
      return name.includes(keyword);
    });
    setListFind(listFinding);
  };

  const topItems = useMemo(() => {
    const results = [];
    if (items?.length > 0) {
      results.push(...items.slice(0, 5));

      if (items.length > results.length) {
        results.push({
          id: 0,
          name: 'Tất cả ngành nghề',
          icon_pos: { x: '74', y: '2986' },
          url: ''
        });
      }
    }

    return results;
  }, [items]);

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
          height={!isMobile ? '620px' : null}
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
