import React from 'react'
import {
  InputPlaceholder,
  InputSelect,
  InputWrapper,
  ModalFooter,
  ModalHeader,
  ModalWrapper,
} from '../style'
import { styled } from 'styled-components'

const ModalContent = styled.div`
  padding: 8px 16px;
`

const GroupWrapper = styled.div`
  height: 100%;
  padding-top: 16px;
`

const GroupItem = (props) => {
  const { item, label, setActiveSubModal, setInput, setLabel } = props

  /** Functions */
  const handleClick = () => {
    setInput('list_group')
    setActiveSubModal(true)
    setLabel(label)
  }

  return (
    <>
      <InputWrapper>
        <InputPlaceholder isShow={false}>{label}</InputPlaceholder>
        <InputSelect handleClick={handleClick} />
      </InputWrapper>
    </>
  )
}

const ModalGroup = (props) => {
  const { item, setActive, setActiveSubModal, setInput, setLabel } = props

  return (
    <>
      <ModalHeader
        label='Khu vực'
        setActive={setActive}
        onClose={() => setActive(false)}
      />

      <ModalContent>
        <GroupWrapper>
          <GroupItem
            setActiveSubModal={setActiveSubModal}
            setInput={setInput}
            label='Tỉnh thành'
            setLabel={setLabel}
          />

          <GroupItem
            setActiveSubModal={setActiveSubModal}
            setInput={setInput}
            label='Quận huyện'
            setLabel={setLabel}
          />
        </GroupWrapper>
      </ModalContent>

      <ModalFooter />
    </>
  )
}

export default ModalGroup
