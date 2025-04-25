import { ContainerV2 } from '@/components/common';
import {
  QuickJobContainer,
  QuickJobItemWrapper,
  QuickJobSplitLine,
  QuickJobTitle
} from './style';
import { useMemo, useState } from 'react';
import { removeAccents } from '@/utils/common';
import { QuickJobItem } from './job-item';
import dynamic from 'next/dynamic';

const PopupJobs = dynamic(() => import('./popup-jobs'), { ssr: false });

const QuickJob = ({ title, quickJobs = [] }) => {
  const [openJobs, setOpenJobs] = useState(false);
  const [listFind, setListFind] = useState(quickJobs);

  const displayItems = useMemo(() => {
    const items = quickJobs.slice(0, 6);

    if (items.length > 0) {
      // PC hiện 6, mobile hiện 5 items => Xử lí thêm thuộc tính để mobile ẩn item cuối danh sách, k tính item "Tất cả".
      items[items.length - 1].pcOnly = true;
    }

    if (quickJobs.length > items.length) {
      items.push({
        id: 0,
        name: 'Tất cả ngành nghề',
        icon_pos: { x: '74', y: '2986' },
        url: ''
      });
    }
    return items;
  }, [quickJobs]);

  const onClose = () => {
    setOpenJobs(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = quickJobs?.filter(e => {
      const name = removeAccents(e.name);
      return name.includes(keyword);
    });
    setListFind(listFinding);
  };

  return (
    <ContainerV2>
      <QuickJobContainer>
        <QuickJobTitle>
          <img src="/images/find-job-icon.png" width={36} height={36} alt="" />
          <h2 className="title">{title}</h2>
        </QuickJobTitle>

        <QuickJobSplitLine />

        <QuickJobItemWrapper>
          {displayItems.map(item => (
            <QuickJobItem
              key={item.id}
              item={{ ...item }}
              setOpenJobs={setOpenJobs}
            />
          ))}
        </QuickJobItemWrapper>
      </QuickJobContainer>

      {openJobs && (
        <PopupJobs data={listFind} search={search} onClose={onClose} />
      )}
    </ContainerV2>
  );
};

export default QuickJob;
