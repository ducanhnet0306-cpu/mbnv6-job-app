import { bodyOverflow } from '@/utils/common';
import React, { useEffect, useState } from 'react';
import {
  CandidateFilterQuick,
  CandidatesFilterAdvance,
  CandidatesFilterWrapper
} from './style';
import { configFilterCandidates } from './data';
import ModalFilterType from '../modal/modal-filter';

const CandidatesFilter = ({
  candidateFilterConfig,
  params,
  setParams,
  handleKeyword
}) => {
  const [activeFilterModal, setActiveFilterModal] = useState(false);
  const [item, setItem] = useState({});

  useEffect(() => {
    bodyOverflow(activeFilterModal);
  }, [activeFilterModal]);

  return (
    <CandidatesFilterWrapper>
      <CandidatesFilterAdvance
        list={configFilterCandidates.advance}
        setActiveFilterModal={setActiveFilterModal}
        setItem={setItem}
        params={params}
        setParams={setParams}
        candidateFilterConfig={candidateFilterConfig}
        handleKeyword={handleKeyword}
      />

      <CandidateFilterQuick
        list={configFilterCandidates.quick}
        params={params}
        setParams={setParams}
      />

      {activeFilterModal && (
        <ModalFilterType
          item={item}
          setActive={setActiveFilterModal}
          params={params}
          setParams={setParams}
          candidateFilterConfig={candidateFilterConfig}
        />
      )}
    </CandidatesFilterWrapper>
  );
};

export default CandidatesFilter;
