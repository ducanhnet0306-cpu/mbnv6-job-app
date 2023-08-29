import { Input } from '@/components/home/search/style';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import { useEffect, useState } from 'react';
import SearchDetail from '../search-detail';
import { searchServices } from '@/services';
import { styled } from 'styled-components';

const limit = 6;

const SearchWrapper = styled.div`
  height: 100vh;
  padding: 16px 12px;
`;

const InputSearchWrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 16px;
  height: 40px;
  border: solid 1px #000000;
  border-radius: 8px;
  background-color: #ffffff;
`;

const TitleSearch = styled.div`
  position: relative;
  width: 100%;
  color: #084ab9;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  margin-top: 16px;

  span {
    font-weight: 700;
  }
`;

export const ModalInputSearch = props => {
  const { isActive, setActive } = props;

  const [input, setInput] = useState('');
  const [isShowSuggest, setIsShowSuggest] = useState(false);
  const [isHaveInput, setIsHaveInput] = useState(false);
  const [listKeyword, setListKeyword] = useState([]);

  //** Effect */
  useEffect(() => {
    if (input) {
      setIsHaveInput(true);
    } else {
      setIsHaveInput(false);
    }
  }, [input]);

  useEffect(() => {
    const debouncing = setTimeout(() => {
      findKeyWord(input);
    }, 300);

    return () => clearTimeout(debouncing);
  }, [input]);

  /** Functions */
  const onCloseModal = () => {
    setActive(false);
  };

  const onChangeInput = e => {
    setInput(e.target.value);
  };

  const onFocusInput = () => {
    setIsShowSuggest(true);
  };

  const onBlurInput = () => {
    setTimeout(() => {
      setIsShowSuggest(false);
    }, 200);
  };

  const findKeyWord = async q => {
    const resp = await searchServices.getSuggests({ q: q, limit: limit });
    if (resp.success) {
      if (resp.data) {
        setListKeyword(resp.data);
        return resp;
      }
    }

    return null;
  };

  return (
    <>
      <ModalHeader onClose={onCloseModal} isAll={true} />

      <SearchWrapper>
        <InputSearchWrapper>
          <img src="/icons/search-icon.svg" width={24} height={24} />

          <Input
            placeholder="Nhập tên công việc, công ty..."
            value={input}
            onChange={onChangeInput}
            onFocus={onFocusInput}
            onBlur={onBlurInput}
          />

          {isShowSuggest && (
            <>
              <SearchDetail
                setValueInput={setInput}
                setCheck={setIsShowSuggest}
                isHaveInput={isHaveInput}
                keyListSearch={listKeyword}
              />
            </>
          )}
        </InputSearchWrapper>

        {listKeyword.length == 0 && isHaveInput && (
          <TitleSearch>
            Tìm kiếm từ khóa <span>{input}</span>
          </TitleSearch>
        )}
      </SearchWrapper>
    </>
  );
};
