import { bodyOverflow } from '@/utils/common';
import React, { useEffect, useState } from 'react';
import {
  CandidateFilterQuick,
  CandidatesFilterAdvance,
  CandidatesFilterWrapper
} from './style';
import { configFilterCandidates } from './data';
import ModalFilterType from '../modal/modal-filter';
import ModalFilterCheckboxType from '../modal/modal-filter-checkbox';
import { useAppContext } from '@/context';

const CandidatesFilter = ({
  candidateFilterConfig,
  params,
  setParams,
  handleKeyword,
  valueInput,
  setValueInput
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [activeFilterModal, setActiveFilterModal] = useState(false);
  const [activeFilterCheckboxModal, setActiveFilterCheckboxModal] =
    useState(false);
  const [item, setItem] = useState({});

  useEffect(() => {
    bodyOverflow(activeFilterModal);
  }, [activeFilterModal]);

  useEffect(() => {
    bodyOverflow(activeFilterCheckboxModal);
  }, [activeFilterCheckboxModal]);

  return (
    <CandidatesFilterWrapper>
      <CandidatesFilterAdvance
        list={configFilterCandidates.advance}
        setActiveFilterModal={setActiveFilterModal}
        setActiveFilterCheckboxModal={setActiveFilterCheckboxModal}
        setItem={setItem}
        params={params}
        setParams={setParams}
        candidateFilterConfig={candidateFilterConfig}
        handleKeyword={handleKeyword}
        valueInput={valueInput}
        setValueInput={setValueInput}
      />

      {isMobile && (
        <CandidateFilterQuick
          list={configFilterCandidates.quick}
          params={params}
          setParams={setParams}
        />
      )}

      {activeFilterModal && (
        <ModalFilterType
          item={item}
          setActive={setActiveFilterModal}
          params={params}
          setParams={setParams}
          candidateFilterConfig={candidateFilterConfig}
        />
      )}

      {activeFilterCheckboxModal && (
        <ModalFilterCheckboxType
          item={item}
          setActive={setActiveFilterCheckboxModal}
          params={params}
          setParams={setParams}
          candidateFilterConfig={candidateFilterConfig}
        />
      )}
    </CandidatesFilterWrapper>
  );
};

export default CandidatesFilter;
