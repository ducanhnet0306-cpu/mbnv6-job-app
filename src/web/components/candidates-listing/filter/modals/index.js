import React, { useState } from 'react';
import { ModalFilter } from './style';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { BtnReset, BtnSubmit } from '@/components/listing/filter/modals/style';
import { CandidatesSubFilter } from './sub-modal';

const defaultValue = {
  changed_at: 0,
  education: 0,
  experience: 0,
  gender: 0,
  is_ready: 0,
  is_satisfied: 0,
  job_contract_type: 0,
  job_types: [],
  job_types_group: []
};

const ModalCandidatesFilter = props => {
  const { isActive, setIsActive, reset } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [activeOption, setActiveOption] = useState(false);
  const [itemActive, setItemActive] = useState({ name: '' });

  const onReset = () => {
    reset(defaultValue);
  };

  const renderFooter = () => (
    <>
      <BtnReset onClick={onReset}>Đặt lại</BtnReset>
      <BtnSubmit type="submit" form="candidate-form">
        Áp dụng
      </BtnSubmit>
    </>
  );

  return (
    <>
      <Popup
        open
        scrollBody
        onClose={() => setIsActive(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        closeWhenClickOutside={activeOption ? false : true}
        height={!isMobile && '663px'}
        headerConfig={{ title: 'Lọc ứng viên' }}
        footer={renderFooter()}
        body={
          <ModalFilter
            {...props}
            setActiveOption={setActiveOption}
            setItemActive={setItemActive}
          />
        }
      />

      {activeOption && (
        <CandidatesSubFilter
          {...props}
          itemActive={itemActive}
          active={activeOption}
          setActive={setActiveOption}
          typeInput={itemActive.typeInput}
        />
      )}
    </>
  );
};

export default ModalCandidatesFilter;
