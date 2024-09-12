import { LinkJobsPopup, ListingLinkWrapper } from './style';
import { Container } from '@/components/common';
import { ListingLinkItem } from '../link/style';
import { useEffect, useState } from 'react';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { removeAccents } from '@/utils/common';

const ListingLinkV2 = ({ items, quickJobs }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [openPopup, setOpenPopup] = useState(false);
  const [listFind, setListFind] = useState([]);

  useEffect(() => {
    if (quickJobs) {
      setListFind(quickJobs);
    }
  }, [quickJobs]);

  const onClose = () => {
    setOpenPopup(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = quickJobs.filter(e => {
      const name = removeAccents(e.name);
      return name.includes(keyword);
    });
    setListFind(listFinding);
  };

  return (
    <Container>
      <ListingLinkWrapper>
        {items.map(item => (
          <ListingLinkItem
            key={item.id}
            item={item}
            setOpenPopup={setOpenPopup}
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
