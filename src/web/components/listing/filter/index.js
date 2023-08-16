import React, { useState } from 'react'
import { FilterMain, FilterWrapper } from './style'
import { Container } from '@/components/common'
import ModalMain from './modals'

const Filter = () => {
  const [input, setInput] = useState()
  const [inputSub, setInputSub] = useState()
  const [active, setActive] = useState(false)
  const [activeSubModal, setActiveSubModal] = useState(false)
  const [label, setLabel] = useState()

  const openModal = (input) => {
    setInput(input)
    setActive(true)
  }

  return (
    <>
      <Container>
        <FilterWrapper>
          <FilterMain onClick={() => openModal('all')}>Lọc</FilterMain>
          <FilterMain onClick={() => openModal('group')}>Địa điểm</FilterMain>
        </FilterWrapper>
      </Container>

      {active && (
        <ModalMain
          isActive={active}
          input={input}
          setInput={setInputSub}
          setActive={setActive}
          setActiveSubModal={setActiveSubModal}
          label={label}
          setLabel={setLabel}
        />
      )}

      {activeSubModal && (
        <ModalMain
          input={inputSub}
          setInput={setInputSub}
          isActive={activeSubModal}
          setActive={setActive}
          setActiveSubModal={setActiveSubModal}
          label={label}
          setLabel={setLabel}
        />
      )}
    </>
  )
}

export default Filter
