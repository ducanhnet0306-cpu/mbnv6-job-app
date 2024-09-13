import { Container } from '@/components/common';
import {
  QuickJobContainer,
  QuickJobItemWrapper,
  QuickJobSplitLine,
  QuickJobsPopup,
  QuickJobTitle
} from './style';
import { QuickJobItem } from '../quick-job/style';
import { useEffect, useState } from 'react';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { removeAccents } from '@/utils/common';

const QuickJobV2 = ({ title, items, quickJobs, loading }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [openJobs, setOpenJobs] = useState(false);
  const [listFind, setListFind] = useState([]);

  useEffect(() => {
    if (quickJobs) {
      setListFind(quickJobs);
    }
  }, [quickJobs]);

  const onClose = () => {
    setOpenJobs(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = quickJobs.filter(e => {
      const name = removeAccents(e.name);
      return name.includes(keyword);
    });
    setListFind(listFinding);
  };
  if (loading) {
    return <></>;
  }

  return (
    <Container>
      <QuickJobContainer>
        <QuickJobTitle>
          <img src="/images/find-job-icon.png" width={36} height={36} alt="" />
          <h2 className="title">{title}</h2>
        </QuickJobTitle>

        <QuickJobSplitLine />

        <QuickJobItemWrapper>
          {items.map(item => (
            <QuickJobItem
              key={item.id}
              item={{ ...item }}
              setOpenJobs={setOpenJobs}
            />
          ))}
        </QuickJobItemWrapper>
      </QuickJobContainer>

      {openJobs && (
        <Popup
          open
          scrollBody
          width="522px"
          height={!isMobile ? '620px' : null}
          onClose={onClose}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          closeWhenClickOutside
          headerConfig={{ title: 'Tất cả ngành nghề' }}
          body={<QuickJobsPopup data={listFind} search={search} />}
        />
      )}
    </Container>
  );
};

export default QuickJobV2;
