import Modal from '@/components/common/modal'
import React from 'react'
import { InputType } from './style'

const ModalMain = (props) => {
  const { isActive, setActive, setActiveSubModal } = props
  return (
    <Modal
      isActive={isActive}
      setActive={setActive}
      setActiveSubModal={setActiveSubModal}
      mobileFull={true}
      renderContent={() => {
        return <InputType {...props} />
      }}
    />
  )
}

export default ModalMain
