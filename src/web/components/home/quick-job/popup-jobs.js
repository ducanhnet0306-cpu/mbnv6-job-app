import { PopupType } from '@/components/common';
import React from 'react';
import { QuickJobsPopup } from './style';
import Popup from '@/components/common/popup';
import { useAppContext } from '@/context';

const PopupJobs = ({ data, search, onClose }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <Popup
      open
      scrollBody
      width="522px"
      height={!isMobile ? '620px' : null}
      onClose={onClose}
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      closeWhenClickOutside
      headerConfig={{ title: 'Tất cả ngành nghề' }}
      body={<QuickJobsPopup data={data} search={search} />}
    />
  );
};

export default PopupJobs;
