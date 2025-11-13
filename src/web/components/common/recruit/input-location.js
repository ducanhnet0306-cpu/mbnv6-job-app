import { device } from 'styles/break-points';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { removeAccents } from '@/utils/common';
import {
  ErrorSpan,
  InputPlaceholder,
  InputWrapper,
  SatisfiedRequired,
  SpecialLabel,
  StyledInput,
  Tooltip
} from './style';
import { Button, ButtonVariant, InputSelect } from '../form';
import { useWatch } from 'react-hook-form';
import {
  IconActive,
  ListItem,
  ListItemWrapper
} from '@/components/job-apply/sub-modal/option-recruit';
import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { LineHR } from '../split-line';

const OptionsContent = styled.div`
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
`;

const OptionsWrapper = styled.ul`
  list-style: none;
  overflow-y: auto;
  padding-right: 8px;
  li {
    width: 100%;
    padding: 8px 16px;
    color: var(--cement-darkest);
    font-size: 14px;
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
  }

  ${device.up.lg`
    height: calc(556px - 63px);
  `}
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

const InputSearch = styled.input`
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

const InputWrapperLocation = styled.div`
  position: relative;
  width: 100%;
  padding: 16px 16px 0 16px;
`;

export const IconActiveAll = styled.div`
  width: 20px;
  height: 20px;
  background: ${props =>
      props.isActive
        ? `url('/icons/checkbox-icon-active.svg')`
        : props.isOverMaxOption
        ? `url('/icons/checkbox-icon-disable.svg')`
        : `url('/icons/checkbox-icon.svg')`}
    center no-repeat;
`;

/** Input name unique RHF. */
export const InputLocation = ({
  errors,
  item,
  control,
  register,
  citiesConfig,
  onOpenLocation
}) => {
  const formValue = useWatch({ name: item.name, control }) || [];
  const formValueDependOn =
    useWatch({
      name: item?.dependOn ? [item.dependOn] : [],
      control
    }) || [];

  const getValidation = () => {
    const validation = {};
    if (item.is_required) {
      validation.validate = v =>
        v?.length > 0 || `Vui lòng chọn ${item.message || item.label}`;
    }
    return validation;
  };

  const openLocation = () => {
    if (onOpenLocation) {
      onOpenLocation(item);
    }
  };

  let inputValue = '';
  let newValues = formValue?.[0] ? [...formValue] : [];
  if (Array.isArray(formValue)) {
    const city = citiesConfig[formValue[0]];
    if (formValue.length > 1) {
      if (city?.parent == 0) {
        newValues.shift();
      }
    }

    const values = newValues.map(v => citiesConfig[v]?.name) || [];
    inputValue = values.join(', ');
  }

  const isDisable = item?.dependOn
    ? formValueDependOn?.[0] && Array.isArray(formValueDependOn[0])
      ? formValueDependOn.length <= 0
      : true
    : false;

  return (
    <InputWrapper>
      {item.specialLabel && (
        <SpecialLabel>
          {item.specialLabel}
          <span className="required"> *</span>
        </SpecialLabel>
      )}
      <StyledInput
        error={!!errors[item.name]}
        className={isDisable ? 'disable' : ''}
      >
        <InputPlaceholder
          isShow={inputValue != ''}
          error={!!errors[item.name]}
          isDisable={isDisable}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <InputSelect
          value={inputValue}
          handleClick={openLocation}
          arrowDown
          isDisable={isDisable}
        />

        <input {...register(item.name, getValidation())} type="hidden" />
      </StyledInput>

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
      {!inputValue && item.satisfiedRequired && <SatisfiedRequired />}
    </InputWrapper>
  );
};

let MAX_ITEMS = 3;
export const LocationModal = ({
  item,
  onClose,
  citiesConfig,
  control,
  setValue,
  isActive,
  isSubModal
}) => {
  const [cities, setCities] = useState([]);
  const [openDistrict, setOpenDistrict] = useState(false);
  const [openCity, setOpenCity] = useState(true);
  const [hasSearch, setHasSearch] = useState(false);
  const [optionsCities, setOptionsCities] = useState([]);
  const [listFindCities, setListFindCities] = useState([]);
  const [optionsDistricts, setOptionsDistricts] = useState([]);
  const [listFindDistricts, setListFindDistricts] = useState([]);
  const [selectedCity, setSelectedCity] = useState({});
  const [isAll, setIsAll] = useState(false);
  const [isShowTooltip, setIsShowTooltip] = useState(false);
  const [isShowAll, setIsShowAll] = useState(true);
  const [districtId, setDistrictId] = useState();

  const formValue = useWatch({ name: item.name, control }) || [];
  const formValueDependOn =
    useWatch({
      name: item?.dependOn ? [item.dependOn] : [],
      control
    }) || [];

  const fieldValueDepend =
    formValueDependOn?.[0] && Array.isArray(formValueDependOn[0]);

  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const isOverMaxOption = formValue?.length >= MAX_ITEMS;

  useEffect(() => {
    if (citiesConfig) {
      const cities = [];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        cities.push(citiesConfig[cityId]);
      });
      setCities(cities);
    }
  }, [citiesConfig]);

  useEffect(() => {
    if (openCity && cities.length > 0) {
      setHasSearch(cities.length > 10);
      setOptionsCities(cities);
      setListFindCities(cities);
    }
  }, [openCity, cities]);

  useEffect(() => {
    //set giá trị cho Quận/huyện dự trên Tỉnh/thành
    if (isActive && item?.dependOn) {
      if (fieldValueDepend) {
        const city = citiesConfig[formValueDependOn[0]];
        let districts = [];
        const districtsId = citiesConfig[city.id]?.childs || [];
        districtsId.forEach(districtId => {
          districts.push(citiesConfig[districtId]);
        });
        setOptionsDistricts(districts);
        setListFindDistricts(districts);
        setOpenDistrict(true);
      }
    }
  }, [isActive, formValueDependOn]);

  // TODO: Hiện tại data chưa đúng. Sau này data đúng thì logic chỉ còn là
  // if (city) {
  //   if (formValue.length > 0) {
  //     setSelectedCity(selectedCity);
  //   }
  // }
  useEffect(() => {
    if (formValue?.length > 0 && Object.keys(citiesConfig).length > 0) {
      const city = citiesConfig[formValue[0]];
      if (city) {
        if (formValue.length > 1) {
          // city.parent !== 0 => Là Quận/Huyện
          if (city.parent !== 0) {
            const selectedCity = citiesConfig[city.parent];
            setSelectedCity(selectedCity);
          } else {
            setSelectedCity(city);
          }
        } else {
          // city.parent == 0 => Là Tỉnh/Thành
          if (city.parent == 0) {
            const selectedCity = city;
            setSelectedCity(selectedCity);
          } else {
            const selectedCity = citiesConfig[city?.parent];
            setSelectedCity(selectedCity);
          }
        }
      }
    }
  }, [formValue, citiesConfig]);

  // TODO: Hiện tại data chưa đúng. Sau này data đúng thì MAX_ITEMS luôn luôn = 4
  // useEffect(() => {
  //   const city = citiesConfig[formValue[0]];
  //   if (formValue.length > 0) {
  //     if (city?.parent == 0) {
  //       MAX_ITEMS = 4;
  //     } else {
  //       MAX_ITEMS = 3;
  //     }
  //   }
  // }, [formValue]);

  useEffect(() => {
    if (selectedCity) {
      const value = [...formValue];
      const city = citiesConfig[value[0]];
      let district = [];

      if (city?.parent > 0) {
        const districts = citiesConfig[selectedCity.id]?.childs || [];
        districts.forEach(id => {
          district.push(citiesConfig[id]);
        });

        setListFindDistricts(district);
      }
    }
  }, [selectedCity]);

  useEffect(() => {
    if (!openDistrict || !isOverMaxOption) {
      setIsShowTooltip(false);
    }
  }, [openDistrict, isOverMaxOption]);

  const searchCities = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = optionsCities.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListFindCities(listFinding);
  };

  const onCloseModal = e => {
    // setOpenCity(false);
    // setOpenDistrict(false);
    onClose();
    e?.preventDefault();
  };

  const onSelectCity = city => {
    if (city.id === 0) {
      setValue(item.name, [0], { shouldValidate: true });
      onCloseModal();
      return;
    }

    if (city.id !== selectedCity.id) {
      setValue(item.name, [city.id], { shouldValidate: true });
      if (item?.fieldAfter) {
        setValue(item.fieldAfter, '');
      }
    }

    onClose();
  };

  const onSelectDistrict = district => {
    let newValues = formValue?.[0] ? [...formValue] : [];

    if (!isOverMaxOption || getIsActiveDistrict(district.id)) {
      // step 1: Remove Tỉnh/Thành
      // const city = citiesConfig[formValue[0]];
      // if (city?.parent == 0) {
      //   newValues.shift();
      // }

      // step 2: Set giá trị Quận/Huyện
      if (newValues.includes(district.id)) {
        newValues = newValues.filter(i => i !== district.id);
      } else {
        newValues = [...newValues, district.id];
      }

      setValue(item.name, newValues, { shouldValidate: true });
    } else {
      setIsShowTooltip(true);
      setDistrictId(district.id);
    }
  };

  const handleBack = () => {
    setOpenDistrict(false);
    setOpenCity(true);
    setIsAll(false);
  };

  const searchDistricts = e => {
    if (e.target.value) {
      setIsShowAll(false);
    } else {
      setIsShowAll(true);
    }

    const keyword = removeAccents(e.target.value);
    let listFinding = optionsDistricts.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListFindDistricts(listFinding);
  };

  const getIsActiveCity = id => id == selectedCity.id;

  const getIsActiveDistrict = id => {
    if (formValue.length <= MAX_ITEMS) {
      return formValue.includes(id);
    } else {
      return false;
    }
  };

  const onClickAll = () => {
    if (!isOverMaxOption) {
      setIsAll(!isAll);
      setValue(item.name, [selectedCity.id]);
    }
  };

  const renderCity = () => (
    <>
      <OptionsContent>
        {true && (
          <InputWrapperLocation>
            <ButtonSearch type="button" />
            <InputSearch
              type="text"
              placeholder={`Tìm Tỉnh/Thành`}
              onChange={searchCities}
            />
          </InputWrapperLocation>
        )}

        <OptionsWrapper className="mb-scroll-y">
          {listFindCities.map(item => (
            <>
              <li
                key={item.id}
                className={getIsActiveCity(item.id) ? 'active' : ''}
                onClick={() => onSelectCity(item)}
              >
                {item.name}
              </li>

              <LineHR />
            </>
          ))}
        </OptionsWrapper>
      </OptionsContent>
    </>
  );

  const renderDistrict = () => (
    <>
      <OptionsContent>
        {hasSearch && (
          <InputWrapperLocation>
            <ButtonSearch type="button" />
            <InputSearch
              type="text"
              placeholder={`Tìm Quận/Huyện`}
              onChange={searchDistricts}
            />
          </InputWrapperLocation>
        )}

        <OptionsWrapper className="mb-scroll-y">
          {isShowAll && (
            <>
              <ListItemWrapper
                // onClick={onClickAll}
                className={isAll ? 'activated' : 'disabled'}
              >
                <ListItem>Tất cả Quận/Huyện</ListItem>
                {/* <IconActiveAll
                  isActive={isAll}
                  isOverMaxOption={isOverMaxOption}
                /> */}
              </ListItemWrapper>

              <LineHR />
            </>
          )}

          {listFindDistricts.map(item => (
            <>
              <ListItemWrapper
                key={item.id}
                onClick={e => onSelectDistrict(item)}
                className={
                  getIsActiveDistrict(item.id) ? 'activated' : 'disabled'
                }
                isAll={isAll}
              >
                <ListItem>{item.name}</ListItem>
                <div className="tool-tip">
                  {isShowTooltip && item.id == districtId && (
                    <Tooltip title="Chọn tối đa 3 khu vực" />
                  )}

                  <IconActive
                    isActive={getIsActiveDistrict(item.id)}
                    isAll={isAll}
                    isOverMaxOption={isOverMaxOption}
                  />
                </div>
              </ListItemWrapper>

              <LineHR />
            </>
          ))}
        </OptionsWrapper>
      </OptionsContent>
    </>
  );

  return (
    <>
      <Popup
        open
        onClose={onClose}
        scrollBody={false}
        type={isMobile ? PopupType.subModal : PopupType.center}
        closeWhenClickOutside={false}
        isSubModal={isSubModal}
        width="490px"
        headerConfig={{ title: item.label }}
        footer={
          openDistrict && (
            <Button
              type="button"
              variant={ButtonVariant.solidBlue}
              onClick={onCloseModal}
            >
              Xác nhận
            </Button>
          )
        }
        body={openDistrict ? renderDistrict() : renderCity()}
      />
    </>
  );
};
