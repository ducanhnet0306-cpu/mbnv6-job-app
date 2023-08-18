import React, { useState } from 'react';
import { FilterContainer, FilterMain, FilterSub, FilterWrapper } from './style';
import ModalMain from './modals';
import { Container } from '@/components/common';

const Filter = props => {
  const { filterConfig, recordFilter } = props;

  const [input, setInput] = useState();
  const [inputSub, setInputSub] = useState();
  const [active, setActive] = useState(false);
  const [activeSubModal, setActiveSubModal] = useState(false);
  const [label, setLabel] = useState();

  const openModal = input => {
    setInput(input);
    setActive(true);
  };

  return (
    <>
      <FilterContainer>
        <Container>
          <FilterWrapper>
            <FilterMain handleClick={() => openModal('all')} />
            <FilterSub handleClick={() => openModal('group')} />
          </FilterWrapper>
        </Container>
      </FilterContainer>

      {active && (
        <ModalMain
          isActive={active}
          input={input}
          setInput={setInputSub}
          setActive={setActive}
          setActiveSubModal={setActiveSubModal}
          label={label}
          setLabel={setLabel}
          filterConfig={filterConfig}
          recordFilter={recordFilter}
        />
      )}

      {activeSubModal && (
        <ModalMain
          input={inputSub}
          setInput={setInputSub}
          isActive={activeSubModal}
          isActiveSubModal={activeSubModal}
          setActive={setActive}
          setActiveSubModal={setActiveSubModal}
          label={label}
          setLabel={setLabel}
          filterConfig={filterConfig}
          recordFilter={recordFilter}
        />
      )}
    </>
  );
};

export default Filter;
