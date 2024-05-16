import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { removeAccents } from '@/utils/common';
import React, { Fragment, useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  CheckboxItemAllWrapper,
  CheckboxItemWrapper,
  IconActive,
  RadioItemWrapper
} from './style';
import { Constant } from '@/resources';
import RenderTypeClick from '../../types/click';
import RenderTypeRadio from '../../types/radio';
import { useWatch } from 'react-hook-form';
import { BtnReset, BtnSubmit } from '@/components/listing/filter/modals/style';
import { OptionsWrapper } from '../../types/style';
import { LineHR } from '@/components/common';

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
  jobConfig,
  control
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  let formValue = useWatch({ name: itemActive.name, control: control });
  let formJobTypeGroups = useWatch({
    name: 'job_types_group',
    control: control
  });

  const [options, setOptions] = useState([]);
  const [optionsJobType, setOptionsJobType] = useState({});
  const [listFind, setListFind] = useState([]);
  const [hasSearch, setHasSearch] = useState(false);
  const [valueInput, setValueInput] = useState('');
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
            optionsGroupBy[item.id] = options.filter(o => o.code === item.code);
          });

          setOptionsJobType(optionsGroupBy);
        }
      }
    }
  }, [itemActive, jobFilterConfig]);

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

  const onClickJobType = (option, idGroup) => {
    // TODO: Multiple values.
    if (itemActive.multiple) {
      if (!Array.isArray(formValue)) {
        formValue = [formValue];
      }

      let newValues = [];
      if (formValue.includes(option.id)) {
        newValues = formValue.filter(i => i !== option.id);
      } else {
        newValues = [...formValue, option.id];
      }
      setValue(itemActive.name, newValues);

      // Case chọn hết tất của child từ sẽ tự động active parent
      let idAllGroup = [...formJobTypeGroups];
      let selectedItemInGroup = [];
      let selectedItem = [...newValues];

      optionsJobType[idGroup].map(i => selectedItemInGroup.push(i.id));

      const set = new Set(selectedItemInGroup);

      const c = selectedItem.filter(i => set.has(i));
      if (c.length === selectedItemInGroup.length) {
        idAllGroup = [...idAllGroup, idGroup];
        setValue('job_types_group', idAllGroup);
      }
    }
    clearErrors(itemActive.name);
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
    if (isAllJobType) {
      setValue('job_types_group', []);
    }
  };

  const onClickJobTypeAllGroup = id => {
    if (!Array.isArray(formJobTypeGroups)) {
      formJobTypeGroups = [formJobTypeGroups];
    }

    let newValues = [];
    if (formJobTypeGroups.includes(id)) {
      newValues = formJobTypeGroups.filter(i => i !== id);
    } else {
      newValues = [...formJobTypeGroups, id];
    }

    setValue('job_types_group', newValues);

    let childIdsArr = [];

    if (newValues.length > 0) {
      newValues.forEach(n =>
        Object.entries(optionsJobType).map(([key, value]) => {
          if (n == key) {
            value.forEach(item => childIdsArr.push(item.id));
          }
        })
      );
    }

    setValue(itemActive.name, childIdsArr);
  };

  const isActive = option => {
    if (itemActive.multiple) {
      if (formValue == 0) {
        formValue = [];
      }

      if (!Array.isArray(formValue)) {
        formValue = [formValue];
      }

      return formValue?.includes(option.id);
    } else {
      return option.id === formValue;
    }
  };

  const isActiveGroup = id => {
    if (formJobTypeGroups == 0) {
      formJobTypeGroups = [];
    }

    if (!Array.isArray(formJobTypeGroups)) {
      formJobTypeGroups = [formJobTypeGroups];
    }

    return formJobTypeGroups?.includes(id);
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
            <CheckboxItemAllWrapper
              onClick={() => onClickJobTypeAllGroup(+key)}
              isAll={isAllJobType}
            >
              <IconActive isAll={isAllJobType} isActive={isActiveGroup(+key)} />
              <span className="content-job-all">
                {jobConfig.job_type_groups.find(e => e.id == key).name}
              </span>
            </CheckboxItemAllWrapper>

            {value.map(item => (
              <Fragment key={item.id}>
                <CheckboxItemWrapper
                  onClick={() => onClickJobType(item, +key)}
                  isAll={isAllJobType}
                  isAllGroup={isActiveGroup(+key) && isActive(item)}
                >
                  <IconActive
                    isActive={isActive(item)}
                    isAll={isAllJobType}
                    isAllGroup={isActiveGroup(+key) && isActive(item)}
                  />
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

      case Constant.typeInputPopup.checkbox:
        return <RenderTypeCheckbox />;

      default:
        return;
    }
  };

  const onReset = () => {
    reset({ ...params, job_types: [], job_types_group: [] });
  };

  const onSubmit = () => {
    if (itemActive.multiple) {
      setValue(itemActive.name, formValue);
      if (isMain) {
        setParams({
          ...params,
          [itemActive.name]: formValue,
          job_types_group: formJobTypeGroups
        });
      }

      setActive(false);
    }
  };

  const renderFooter = () => (
    <>
      <BtnReset onClick={onReset}>Đặt lại</BtnReset>
      <BtnSubmit onClick={onSubmit}>Áp dụng</BtnSubmit>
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
