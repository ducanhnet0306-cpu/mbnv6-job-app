import { LineHR } from '@/components/common';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { groupBy, removeAccents } from '@/utils/common';
import React, { Fragment, useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  CheckboxItemAllWrapper,
  CheckboxItemWrapper,
  IconActive,
  RadioItemWrapper
} from './style';
import { Constant } from '@/resources';
import { BtnReset, BtnSubmit } from '@/components/listing/filter/modals/style';

export const SubModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9004;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
`;

export const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9005;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  ${props => {
    if (props.isSearch) {
      return device.down.lg(`top: 50px;`);
    }
    return device.down.lg(`top: 30%;`);
  }}
  ${device.up.lg`
    top: 0;
  `}
`;

export const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    margin: 50px auto;
    min-height: calc(100% - 120px);
    max-width: 522px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;

export const SubModalContent = styled.div`
  width: 522px;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: 100%;
    height: 100vh;
  `}
  ${device.up.lg`
    margin: 0px auto;
  `}
`;

const OptionsContent = styled.div`
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
  margin-bottom: 30px;
`;

const OptionsWrapper = styled.ul`
  list-style: none;
  overflow-y: auto;

  li {
    width: 100%;
    padding: 16px;
    color: var(--cement-darkest);
    font-size: 14px;
    cursor: pointer;
    line-height: 21px;
    &:last-child {
      border-bottom: none;
    }
    position: relative;
    &.active {
      color: #084ab9;
      &:before {
        content: url('/icons/tick-blue.svg');
        right: 0;
        position: absolute;
      }
    }
  }

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: #dadcdf;
    border-left: 2px solid white;
    border-right: 2px solid white;
  }

  &::-webkit-scrollbar-thumb {
    background: #b1b3b5;
    border-radius: 8px;
    background-clip: padding-box;
  }
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 16px;
`;

const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 48px;
  outline: none;
  padding-left: 50px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  font-size: 14px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  padding-right: 30px;
  margin-bottom: 10px;
  line-height: 21px;
`;

const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 29px;
  left: 36px;
  cursor: pointer;
`;

export const CandidatesSubFilter = ({
  active,
  setActive,
  itemActive,
  jobFilterConfig,
  setValue,
  clearErrors,
  getValues,
  reset,
  params,
  setParams,
  // Cờ xác định filter được mở ở selectedFilter hay không
  isMain = false,
  titleAll = 'Tất cả',
  typeInput = 'tick',
  jobConfig
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  let formValue = getValues(itemActive.name);

  const [options, setOptions] = useState([]);
  const [optionsJobType, setOptionsJobType] = useState({});
  const [listFind, setListFind] = useState([]);
  const [hasSearch, setHasSearch] = useState(false);
  const [valueInput, setValueInput] = useState();
  const [isAllJobType, setIsAllJobType] = useState(false);

  //** Effects */
  useEffect(() => {
    // Case input modal chỉnh sửa hồ sơ.
    if (itemActive.input_type === 'option_api') {
      if (itemActive.dataSources) {
        if (
          itemActive.dataSources.from === 'job_config' &&
          itemActive.dataSources.name !== 'job_types'
        ) {
          const options = jobFilterConfig[itemActive.dataSources.name] || [];
          setOptions([...options]);
          setListFind([...options]);
          setHasSearch(options.length > 10);
        } else {
          const options = jobFilterConfig[itemActive.dataSources.name] || [];
          const optionsGroupBy = {};

          jobConfig.job_type_groups.forEach(item => {
            optionsGroupBy[item.name] = options.filter(
              o => o.code === item.code
            );
          });

          setOptionsJobType(optionsGroupBy);
        }
      }
    }
  }, [itemActive, jobFilterConfig]);

  useEffect(() => {
    if (formValue === 0) {
      formValue = [];
    }
  }, [formValue]);

  //** Functions */
  const onCloseModal = () => {
    setActive(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = options.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListFind(listFinding);
    setValueInput(e.target.value);
  };

  const onSelect = option => {
    // TODO: Multiple values.
    if (itemActive.multiple) {
      let newValues = [];
      if (formValue.includes(option.id)) {
        newValues = formValue.filter(i => i !== option.id);
      } else {
        newValues = [...formValue, option.id];
      }
      setValue(itemActive.name, newValues);
      if (isMain) {
        setParams({ ...params, [itemActive.name]: newValues });
      }
    } else {
      setValue(itemActive.name, option.id);
      if (isMain) {
        setParams({ ...params, [itemActive.name]: option.id });
      }
    }
    clearErrors(itemActive.name);
    setActive(false);
  };

  const onClickAll = () => {
    setValue(itemActive.name, 0);
    if (isMain) {
      setParams({ ...params, [itemActive.name]: 0 });
    }
    setActive(false);
  };

  const onClickJobTypeAll = () => {
    setIsAllJobType(!isAllJobType);
    setValue(itemActive.name, 0);
  };

  const isActive = option => {
    if (itemActive.multiple) {
      return formValue?.includes(option.id);
    } else {
      return option.id === formValue;
    }
  };

  const RenderTypeClick = () => {
    return (
      <OptionsContent>
        {hasSearch && (
          <InputWrapper>
            <ButtonSearch type="button" />
            <Input placeholder={`Tìm ${itemActive.label}`} onChange={search} />
          </InputWrapper>
        )}

        <OptionsWrapper>
          {hasSearch && !valueInput && (
            <>
              <li className={!formValue && 'active'} onClick={onClickAll}>
                {titleAll}
              </li>
              <LineHR />
            </>
          )}
          {listFind.map((item, index) => (
            <Fragment key={index}>
              <li
                className={isActive(item) ? 'active' : ''}
                onClick={() => onSelect(item)}
              >
                {item.name}
              </li>

              <LineHR />
            </Fragment>
          ))}
        </OptionsWrapper>
      </OptionsContent>
    );
  };

  const RenderTypeRadio = () => {
    return (
      <OptionsContent>
        {hasSearch && (
          <InputWrapper>
            <ButtonSearch type="button" />
            <Input placeholder={`Tìm ${itemActive.label}`} onChange={search} />
          </InputWrapper>
        )}

        <OptionsWrapper>
          {!valueInput && (
            <>
              <RadioItemWrapper onClick={onClickAll}>
                {!formValue ? (
                  <img src="/icons/radio-check.svg" alt="" />
                ) : (
                  <img src="/icons/radio-uncheck.svg" alt="" />
                )}
                <span className="content-all">{titleAll}</span>
              </RadioItemWrapper>
              <LineHR />
            </>
          )}
          {listFind.map((item, index) => (
            <Fragment key={index}>
              <RadioItemWrapper onClick={() => onSelect(item)}>
                {isActive(item) ? (
                  <img src="/icons/radio-check.svg" alt="" />
                ) : (
                  <img src="/icons/radio-uncheck.svg" alt="" />
                )}
                <span className="content-all">{item.name}</span>
              </RadioItemWrapper>
              <LineHR />
            </Fragment>
          ))}
        </OptionsWrapper>
      </OptionsContent>
    );
  };

  const RenderTypeCheckbox = () => {
    return (
      <OptionsWrapper>
        <CheckboxItemWrapper onClick={onClickJobTypeAll}>
          <IconActive isActive={isAllJobType} />
          <span className="content-all">{titleAll}</span>
        </CheckboxItemWrapper>
        <LineHR />

        {Object.entries(optionsJobType).map(([key, value]) => (
          <Fragment key={key}>
            <CheckboxItemAllWrapper>
              <IconActive isAll={isAllJobType} />
              <span className="content-job-all">{key}</span>
            </CheckboxItemAllWrapper>

            {value.map(item => (
              <Fragment key={item.id}>
                <CheckboxItemWrapper>
                  <IconActive isActive={isActive(item)} isAll={isAllJobType} />
                  <span className="content-all">{item.name}</span>
                </CheckboxItemWrapper>

                <LineHR />
              </Fragment>
            ))}
          </Fragment>
        ))}
      </OptionsWrapper>
    );
  };

  const onRenderTypeInput = type => {
    switch (type) {
      case Constant.typeInputPopup.tick:
        return <RenderTypeClick />;

      case Constant.typeInputPopup.radio:
        return <RenderTypeRadio />;

      case Constant.typeInputPopup.checkbox:
        return <RenderTypeCheckbox />;

      default:
        return;
    }
  };

  const renderFooter = () => (
    <>
      <BtnReset>Đặt lại</BtnReset>
      <BtnSubmit>Áp dụng</BtnSubmit>
    </>
  );

  return (
    <>
      <Popup
        open
        scrollBody
        onClose={onCloseModal}
        headerConfig={{
          title: itemActive.label,
          hasBack: true,
          hasClose: false,
          onBack: onCloseModal
        }}
        type={
          isMobile
            ? itemActive.is_pin
              ? PopupType.pinBottom
              : PopupType.subModal
            : PopupType.center
        }
        height={isMobile ? (itemActive.is_pin ? '480px' : '100%') : '663px'}
        isSubModal
        footer={itemActive.isShowFooter && renderFooter()}
        body={onRenderTypeInput(typeInput)}
      />
    </>
  );
};
