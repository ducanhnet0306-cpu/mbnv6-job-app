import { Button, ButtonVariant } from '@/components/common/form';
import { ModalFooter } from '@/components/common/jobseeker/view-profile/style';
import Popup, { PopupType } from '@/components/common/popup';
import { Tooltip } from '@/components/common/recruit/style';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import { useAppContext } from '@/context';
import { categoryServices } from '@/services';
import { device } from '@/styles/break-points';
import { bodyOverflow, removeAccents } from '@/utils/common';
import React, { useEffect, useState } from 'react';
import { useWatch } from 'react-hook-form';
import styled from 'styled-components';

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
    margin: 20px auto;
    min-height: calc(100% - 162px);
    max-width: 572px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;

export const SubModalContent = styled.div`
  width: 490px;
  height: 556px;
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
  border-radius: ${props => !props.multiple && '0 0 16px 16px'};
`;

const OptionsWrapper = styled.ul`
  list-style: none;
  overflow-y: auto;
  padding-right: 8px;
  li {
    width: 100%;
    border-bottom: 1px solid var(--cement-lighter);
    padding: 8px;
    color: var(--cement-darkest);
    font-size: 16px;
    cursor: pointer;
    line-height: 22px;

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

    &.disable {
      pointer-events: ${props => (props.isOverMaxOption ? 'none' : 'all')};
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

  ${device.up.lg`
    height: calc(556px - 63px);
  `}
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 16px 16px 0 16px;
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
  font-size: 16px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  padding-right: 30px;
  margin-bottom: 10px;
`;

const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 29px;
  left: 28px;
  cursor: pointer;
`;

export const ListItemWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 16px;
  cursor: pointer;
  position: relative;

  &:last-child {
    border-bottom: none;
  }

  &.activated {
    color: #084ab9;
  }

  &.disabled {
    pointer-events: ${props => (props.isAll ? 'none' : 'all')};
  }

  .tool-tip {
    display: flex;
    flex-direction: row;
    gap: 6px;
    align-items: center;
    justify-content: center;
  }
`;

export const ListItem = styled.div`
  color: var(--cement-darkest);
  font-size: 14px;
  line-height: 22px;
  padding: 4.5px 0 4.5px 0;
  position: relative;
`;

export const IconActive = styled.div`
  width: 20px;
  height: 20px;
  background: ${props =>
      props.isAll
        ? ` url('/icons/checkbox-icon-active-disable.svg')`
        : props.isActive
        ? `url('/icons/checkbox-icon-active.svg')`
        : props.isOverMaxOption
        ? `url('/icons/checkbox-icon-disable.svg')`
        : `url('/icons/checkbox-icon.svg')`}
    center no-repeat;
`;

export const ModalOptionRecruit = props => {
  const {
    active,
    setActive,
    itemActive,
    jobConfig,
    setValue,
    clearErrors,
    getValues,
    control,
    maxOption = 0
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  let formValue = getValues(itemActive.name);
  const isOverMaxOption =
    maxOption > 0 ? formValue?.length >= maxOption : false;

  const [options, setOptions] = useState([]);
  const [listFind, setListFind] = useState([]);
  const [hasSearch, setHasSearch] = useState(false);
  const [isShowTooltip, setIsShowTooltip] = useState(false);
  const [jobTypeId, setJobTypeId] = useState();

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
    } else {
      // Case input modal Ứng tuyển.
      setOptions(itemActive.options);
      setListFind(itemActive.options);
      setHasSearch(itemActive.options?.length > 10);
    }
  }, [itemActive, jobConfig]);

  useEffect(() => {
    if (active) {
      bodyOverflow(active);
    } else {
      bodyOverflow(false);
    }
  }, [active]);

  useEffect(() => {
    return () => {
      bodyOverflow(false);
    };
  }, []);

  useEffect(() => {
    if (!active || !isOverMaxOption) {
      setIsShowTooltip(false);
    }
  }, [active, isOverMaxOption]);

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
  };

  const onSelect = option => {
    // TODO: Multiple values.
    if (itemActive.multiple) {
      if (!isOverMaxOption || isActive(option)) {
        let newValues = [];
        if (formValue.includes(option.id)) {
          newValues = formValue.filter(i => i !== option.id);
        } else {
          newValues = [...formValue, option.id];
        }
        setValue(itemActive.name, newValues);
      } else {
        setIsShowTooltip(true);
        setJobTypeId(option.id);
      }
    } else {
      setValue(itemActive.name, option.id);
      setActive(false);
    }
    clearErrors(itemActive.name);
  };

  const isActive = option => {
    if (itemActive.multiple) {
      return formValue?.includes(option.id);
    } else {
      return option.id === formValue;
    }
  };

  return (
    <>
      <Popup
        open
        onClose={onCloseModal}
        scrollBody={false}
        type={isMobile ? PopupType.subModal : PopupType.center}
        closeWhenClickOutside={false}
        isSubModal
        headerConfig={{ title: itemActive.label }}
        footer={
          itemActive.multiple && (
            <Button
              type="button"
              variant={ButtonVariant.solidBlue}
              onClick={onCloseModal}
            >
              Xác nhận
            </Button>
          )
        }
        body={
          <>
            <OptionsContent multiple={itemActive.multiple}>
              {hasSearch && (
                <InputWrapper>
                  <ButtonSearch type="button" />
                  <Input
                    placeholder={`Tìm ${itemActive.label}`}
                    onChange={search}
                  />
                </InputWrapper>
              )}

              <OptionsWrapper isOverMaxOption={isOverMaxOption}>
                {listFind.map((item, index) => (
                  <>
                    {itemActive.multiple ? (
                      <>
                        <ListItemWrapper
                          key={index}
                          onClick={() => onSelect(item)}
                          className={isActive(item) ? 'activated' : 'disabled'}
                          isOverMaxOption={isOverMaxOption}
                        >
                          <ListItem>{item.name}</ListItem>
                          <div className="tool-tip">
                            {isShowTooltip && item.id == jobTypeId && (
                              <Tooltip title="Chọn tối đa 5 ngành nghề" />
                            )}

                            <IconActive
                              isActive={isActive(item)}
                              isOverMaxOption={isOverMaxOption}
                            />
                          </div>
                        </ListItemWrapper>

                        <LineHR />
                      </>
                    ) : (
                      <>
                        <li
                          key={index}
                          className={isActive(item) ? 'active' : ''}
                          onClick={() => onSelect(item)}
                        >
                          {item.name}
                        </li>
                      </>
                    )}
                  </>
                ))}
              </OptionsWrapper>
            </OptionsContent>
          </>
        }
      />
    </>
  );
};
