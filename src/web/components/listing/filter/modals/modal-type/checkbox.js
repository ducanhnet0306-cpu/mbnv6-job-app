import React, { useState } from 'react'
import { InputPlaceholder, ModalFooter, ModalHeader } from '../style'
import { styled } from 'styled-components'

const data = [
  { id: 1, name: 'Dưới 10 triệu' },
  { id: 2, name: 'Từ 10 triệu đến 15 triệu' },
  { id: 3, name: 'Từ 15 triệu đến 20 triệu' },
  { id: 4, name: 'Từ 20 triệu đến 25 triệu' },
  { id: 5, name: 'Từ 25 triệu đến 35 triệu' },
  { id: 6, name: 'Từ 35 triệu đến 50 triệu' },
  { id: 7, name: 'Trên 50 triệu' },
]

const TopContent = styled.div`
  padding: 24px 16px 24px 16px;
`

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`

const InputPriceWrapper = styled.div`
  width: 100%;
  cursor: pointer;
  height: 48px;
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;
  display: flex;
  align-items: center;
`

const ContentWrapper = styled.ul`
  list-style: none;
  max-height: 70vh;
  padding: 0px 0px 0px 16px;
`

const CheckboxItem = styled.li`
  cursor: pointer;
  margin-bottom: 16px;
  font-size: 16px;
  line-height: 22px;
  background: url('/icons/radio-uncheck.svg') left center no-repeat;

  &.active {
    background: url('/icons/radio-check.svg') left center no-repeat;
  }

  span {
    margin-left: 25px;
    font-size: 14px;
    line-height: 21px;
  }
`

const InputSalaryWrapper = styled.div`
  padding: 13px 0px 13px 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  border: 0px;
  background: transparent;
  cursor: pointer;

  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    width: 100%;
  }
`

const Input = (props) => {
  const { value } = props

  return (
    <>
      <InputSalaryWrapper>
        <span className='value'>{value}</span>
      </InputSalaryWrapper>
    </>
  )
}

const ModalCheckbox = (props) => {
  const { setActiveSubModal, isActiveSubModal } = props

  const [isIndex, setIsIndex] = useState(-1)

  /** Effects */

  /** Functions */
  const onClose = () => {
    setActiveSubModal(false)
  }

  const handleClick = (index) => {
    setIsIndex(index)
  }

  return (
    <>
      <ModalHeader label='Mức lương' onClose={onClose} />

      <TopContent>
        <InputWrapper>
          <InputPriceWrapper>
            <InputPlaceholder>Lương tối thiểu</InputPlaceholder>
            <Input />
          </InputPriceWrapper>

          <InputPriceWrapper>
            <InputPlaceholder>Lương tối đa</InputPlaceholder>
            <Input />
          </InputPriceWrapper>
        </InputWrapper>
      </TopContent>

      <ContentWrapper>
        {data.map((item, index) => (
          <>
            <CheckboxItem
              key={item.id}
              onClick={() => handleClick(index)}
              className={isIndex == index && 'active'}
            >
              <span>{item.name}</span>
            </CheckboxItem>
          </>
        ))}
      </ContentWrapper>

      <ModalFooter isActiveSubModal={isActiveSubModal} />
    </>
  )
}

export default ModalCheckbox
