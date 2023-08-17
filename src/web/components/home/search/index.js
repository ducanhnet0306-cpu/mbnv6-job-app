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
import Link from 'next/link'
import { Resources } from '@/resources'
import SearchDetail from '@/components/layout/header/header-top/header-search/search-detail'
import { searchServices } from '@/services/search-services'
import { categoryServices } from '@/services'
import { cityServices } from '@/services/city-services'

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
  const [input, setInput] = useState()
  const [location, setLocation] = useState()
  const [isHaveInput, setIsHaveInput] = useState(false)
  const [check, setCheck] = useState(false)
  const [listKeyword, setListKeyword] = useState([])
  const [aa, setAa] = useState([])

  //** Effect */
  useEffect(() => {
    if (input) {
      setIsHaveInput(true)
    } else {
      setIsHaveInput(false)
    }
  }, [input])

  useEffect(() => {
    const debouncing = setTimeout(() => {
      findKeyword(input)
    }, 300)

    return () => clearTimeout(debouncing)
  }, [input])

  //** Function */
  const onFocusInput = () => {
    setCheck(true)
  }

  const onBlur = () => {
    setTimeout(() => {
      setCheck(false)
    }, 200)
  }

  const findKeyword = async (q) => {
    const resp = await searchServices.getSuggests({ q: q })
    if (resp.success) {
      if (resp.response) {
        setListKeyword(resp.response)
        return resp
      }
    }
    return null
  }

  const handleChangeInput = (e) => {
    setInput(e.target.value)
  }

  return (
    <HomeSearchWrapper cover={cover} coverMobile={coverMobile}>
      <HomeSearchContent>
        <FilterWrapper>
          <InputWrapper>
            <img src='/icons/search-icon.svg' width={24} height={24} />
            <Input
              placeholder='Nhập tên công việc, công ty...'
              value={input}
              onChange={(e) => handleChangeInput(e)}
              onFocus={onFocusInput}
              onBlur={onBlur}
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
            <Location value={location} setValue={setLocation} />
          </InputWrapper>

          <SearchButton>Tìm ngay</SearchButton>
        </FilterWrapper>

        <Sologan>
          <Link href={Resources.pages.candidates} className='slogan'>
            {'"Có hồ sơ - Có việc làm"'}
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
