import { useEffect, useState } from 'react'
import {
  HomeSearchContent,
  HomeSearchWrapper,
  FilterWrapper,
  Input,
  Location,
  SearchButton,
  Sologan,
  InputWrapper,
} from './style'
import BackgroundImageStatic from '../../common/background-image'
import Link from 'next/link'
import SearchDetail from '@/components/layout/header/header-top/header-search/search-detail'

const history = [
  { id: 1, name: 'Mua nhà quận 1' },
  { id: 2, name: 'Mua nhà quận 2' },
  { id: 3, name: 'Mua nhà quận 3' },
  { id: 4, name: 'Mua nhà quận 4' },
  { id: 5, name: 'Mua nhà quận 5' },
]

const keyList = [
  { id: 1, name: 'Bán nhà quận 1' },
  { id: 2, name: 'Bán nhà quận 2' },
  { id: 3, name: 'Bán nhà quận 3' },
  { id: 4, name: 'Bán nhà quận 4' },
  { id: 5, name: 'Bán nhà quận 5' },
]

const HomeSearch = ({ cover, coverMobile }) => {
  const [input, setInput] = useState({ keyword: '', location: {} })
  const [isHaveInput, setIsHaveInput] = useState(false)
  const [check, setCheck] = useState(false)

  //** Effect */
  useEffect(() => {
    if (input.keyword) {
      setIsHaveInput(true)
    } else {
      setIsHaveInput(false)
    }
  }, [input.keyword])

  //** Function */
  const onFocusInput = () => {
    setCheck(true)
  }

  const onBlur = () => {
    setTimeout(() => {
      setCheck(false)
    }, 200)
  }

  return (
    <HomeSearchWrapper cover={cover} coverMobile={coverMobile}>
      <HomeSearchContent>
        <FilterWrapper>
          <InputWrapper>
            <BackgroundImageStatic
              className='search-icon'
              widthSize='24px'
              heightSize='24px'
              position='-548px -109px'
            />
            <Input
              placeholder='Nhập tên công việc, công ty...'
              value={input.keyword}
              onChange={(e) => setInput({ ...input, keyword: e.target.value })}
              onFocus={onFocusInput}
              onBlur={onBlur}
              autoComplete='off'
            />

            {check && (
              <>
                <SearchDetail
                  valueInput={input}
                  setValueInput={setInput}
                  historyListSearch={history}
                  keyListSearch={keyList}
                  setCheck={setCheck}
                  isHaveInput={isHaveInput}
                />
              </>
            )}
          </InputWrapper>

          <InputWrapper>
            <Location value={input.location} setValue={setInput} />
          </InputWrapper>

          <SearchButton>Tìm ngay</SearchButton>
        </FilterWrapper>

        <Sologan>
          <Link href='/candidates' className='slogan'>
            "Có hồ sơ - Có việc làm"
          </Link>{' '}
          <span className='only-pc'>
            Tạo hồ sơ ứng viên ngay, chỉ mất vài phút
          </span>
        </Sologan>
      </HomeSearchContent>
    </HomeSearchWrapper>
  )
}

export default HomeSearch
