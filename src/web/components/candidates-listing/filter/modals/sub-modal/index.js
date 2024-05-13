import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { removeAccents } from '@/utils/common';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Constant } from '@/resources';
import RenderTypeClick from '../../types/click';
import RenderTypeRadio from '../../types/radio';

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

export const CandidatesSubFilter = ({
  active,
  setActive,
  itemActive,
  jobConfig,
  setValue,
  clearErrors,
  getValues,
  reset,
  params,
  setParams,
  // Cờ xác định filter được mở ở selectedFilter hay không
  isMain = false,
  titleAll = 'Tất cả',
  typeInput = 'tick'
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  let formValue = getValues(itemActive.name);

  const [options, setOptions] = useState([]);
  const [listFind, setListFind] = useState([]);
  const [hasSearch, setHasSearch] = useState(false);
  const [valueInput, setValueInput] = useState('');

  //** Effects */
  useEffect(() => {
    // Case input modal chỉnh sửa hồ sơ.
    if (itemActive.input_type === 'option_api') {
      if (itemActive.dataSources) {
        if (itemActive.dataSources.from === 'job_config') {
          const options = jobConfig[itemActive.dataSources.name] || [];
          setOptions([...options]);
          setListFind([...options]);
          setHasSearch(options.length > 10);
        }
      }
    }
  }, [itemActive, jobConfig]);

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

  const isActive = option => {
    if (itemActive.multiple) {
      return formValue?.includes(option.id);
    } else {
      return option.id === formValue;
    }
  };

  const onRenderTypeInput = type => {
    switch (type) {
      case Constant.typeInputPopup.tick:
        return (
          <RenderTypeClick
            onClickAll={onClickAll}
            isActive={isActive}
            formValue={formValue}
            onSelect={onSelect}
            titleAll={titleAll}
            search={search}
            hasSearch={hasSearch}
            listFind={listFind}
            valueInput={valueInput}
            itemActive={itemActive}
          />
        );

      case Constant.typeInputPopup.radio:
        return (
          <RenderTypeRadio
            onClickAll={onClickAll}
            isActive={isActive}
            formValue={formValue}
            onSelect={onSelect}
            titleAll={titleAll}
            listFind={listFind}
            valueInput={valueInput}
          />
        );

      default:
        return;
    }
  };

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
        body={onRenderTypeInput(typeInput)}
      />
    </>
  );
};
