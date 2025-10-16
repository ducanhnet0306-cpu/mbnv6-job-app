import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { removeAccents } from '@/utils/common';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Constant } from '@/resources';
import RenderTypeClick from '../../types/click';
import RenderTypeRadio from '../../types/radio';
import { useWatch } from 'react-hook-form';
import { BtnReset, BtnSubmit } from '@/components/listing/filter/modals/style';
import RenderTypeCheckbox from '../../types/checkbox';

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

  control,
  isAll,
  setIsAll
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
  // State này để lưu giá trị tạm thời của từng job type
  // khi ấn btn 'Áp dụng' mới lưu vào useForm
  let [jobTypes, setJobTypes] = useState(formValue);
  let [jobTypeGroup, setJobTypeGroup] = useState(formJobTypeGroups);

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
          const jobTypesParams = params[itemActive.name];
          const optionsGroupBy = {};
          let idsGroupBy = [];

          jobFilterConfig?.job_type_groups?.forEach(item => {
            const optionsFilter = options.filter(o => o.code === item.code);

            if (jobTypesParams.length > 0) {
              const jobTypesParamsSet = new Set(jobTypesParams);

              const allOptionsIncluded = optionsFilter.every(option =>
                jobTypesParamsSet.has(option.id)
              );

              if (allOptionsIncluded) {
                idsGroupBy.push(item.code);
              }
            }

            optionsGroupBy[item.code] = optionsFilter;
          });

          setJobTypeGroup(idsGroupBy);
          setOptionsJobType(optionsGroupBy);
        }
      }
    }
  }, [itemActive, jobFilterConfig]);

  //If isAll = true, active option 'Tất cả' of job types filter
  useEffect(() => {
    if (active && isAll) {
      setIsAllJobType(true);
    }
  }, [active, isAll]);

  //If choose all group -> active 'Tất cả' of job types filter
  useEffect(() => {
    if (jobTypeGroup && Object.keys(optionsJobType).length > 0) {
      if (jobTypeGroup.length === Object.keys(optionsJobType).length) {
        setIsAllJobType(true);
        setIsAll(true);
        setJobTypes([]);
        setJobTypeGroup([]);
      }
    }
  }, [jobTypeGroup, optionsJobType]);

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
      setIsAll(false);

      if (!Array.isArray(jobTypes)) {
        jobTypes = [jobTypes];
      }

      let newValues = [];
      if (jobTypes.includes(option.id)) {
        newValues = jobTypes.filter(i => i !== option.id);
      } else {
        newValues = [...jobTypes, option.id];
      }
      setJobTypes(newValues);

      // Case chọn hết tất của child từ sẽ tự động active parent
      let idAllGroup = [...jobTypeGroup];
      let selectedItemInGroup = [];
      let selectedItem = [...newValues];

      optionsJobType[idGroup].map(i => selectedItemInGroup.push(i.id));

      const set = new Set(selectedItemInGroup);

      const c = selectedItem.filter(i => set.has(i));

      if (c.length === selectedItemInGroup.length) {
        idAllGroup = [...idAllGroup, idGroup];
        setJobTypeGroup(idAllGroup);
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
    setJobTypes(0);
    setJobTypeGroup([]);
  };

  const onClickJobTypeAllGroup = code => {
    if (!Array.isArray(jobTypeGroup)) {
      jobTypeGroup = [jobTypeGroup];
    }

    let newValues = [];
    if (jobTypeGroup.includes(code)) {
      newValues = jobTypeGroup.filter(i => i !== code);
    } else {
      newValues = [...jobTypeGroup, code];
    }

    setJobTypeGroup(newValues);

    let childIdsArr = [...jobTypes];

    if (newValues.length > 0) {
      newValues.forEach(n =>
        optionsJobType[n]?.forEach(item => {
          if (!childIdsArr.includes(item.id)) {
            childIdsArr.push(item.id);
          }
        })
      );
    }

    // Khi uncheck parent -> uncheck tất cả child của parent
    if (!newValues.includes(code)) {
      optionsJobType[code]?.forEach(item => {
        if (childIdsArr.includes(item.id)) {
          childIdsArr = childIdsArr.filter(c => c != item.id);
        }
      });
    }

    setJobTypes(childIdsArr);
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

  const isActiveMulti = option => {
    if (jobTypes == 0) {
      jobTypes = [];
    }

    if (!Array.isArray(jobTypes)) {
      jobTypes = [jobTypes];
    }

    return jobTypes?.includes(option.id);
  };

  const isActiveGroup = id => {
    if (jobTypeGroup == 0) {
      jobTypeGroup = [];
    }

    if (!Array.isArray(jobTypeGroup)) {
      jobTypeGroup = [jobTypeGroup];
    }

    return jobTypeGroup?.includes(id);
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
        return (
          <RenderTypeCheckbox
            onClickJobTypeAll={onClickJobTypeAll}
            isAllJobType={isAllJobType}
            isActive={isActiveMulti}
            isActiveGroup={isActiveGroup}
            titleAll={titleAll}
            optionsJobType={optionsJobType}
            onClickJobTypeAllGroup={onClickJobTypeAllGroup}
            jobConfig={jobFilterConfig}
            onClickJobType={onClickJobType}
          />
        );

      default:
        return;
    }
  };

  const onReset = () => {
    setJobTypes([]);
    setJobTypeGroup([]);

    if (isAllJobType) {
      setIsAllJobType(false);
    }
  };

  const onSubmit = () => {
    if (itemActive.multiple) {
      setValue(itemActive.name, jobTypes);
      setValue('job_types_group', jobTypeGroup);
      setIsAll(!isAllJobType);
      if (isAllJobType) {
        setIsAll(isAllJobType);
      } else {
        setIsAll(false);
      }

      if (isMain) {
        setParams({
          ...params,
          [itemActive.name]: jobTypes,
          job_types_group: jobTypeGroup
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
