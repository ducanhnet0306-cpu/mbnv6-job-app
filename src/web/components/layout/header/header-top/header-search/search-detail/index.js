import { createRef, useEffect } from 'react'
import {
  ItemSearch,
  ItemSearchContainer,
  LineHR,
  SearchContainer,
} from './style'

const SearchDetail = (props) => {
  const {
    valueInput,
    setValueInput,
    historyListSearch,
    keyListSearch,
    setCheck,
    check,
    isHaveInput,
  } = props

  // const ref = createRef(null)

  // /** Effect */
  // useEffect(() => {
  //   if (check) {
  //     ref.current?.focus()
  //   }
  // }, [check])

  /** Function */
  const handleClick = () => {
    setCheck(false)
  }

  return (
    <SearchContainer>
      {isHaveInput ? (
        <>
          <ItemSearchContainer>
            {keyListSearch.map((key) => (
              <ItemSearch key={key.id} onClick={handleClick}>
                {key.name}
              </ItemSearch>
            ))}
          </ItemSearchContainer>
        </>
      ) : (
        <>
          {historyListSearch && (
            <ItemSearchContainer>
              <h3>Lịch sử tìm kiếm</h3>
              <>
                {historyListSearch.map((history) => (
                  <ItemSearch key={history.id} onClick={handleClick}>
                    {history.name}
                  </ItemSearch>
                ))}
              </>
            </ItemSearchContainer>
          )}

          <LineHR />

          {keyListSearch && (
            <ItemSearchContainer>
              <h3>Kết quả tìm kiếm</h3>
              <>
                {keyListSearch.map((key) => (
                  <ItemSearch key={key.id} onClick={handleClick}>
                    {key.name}
                  </ItemSearch>
                ))}
              </>
            </ItemSearchContainer>
          )}
        </>
      )}
    </SearchContainer>
  )
}

export default SearchDetail
