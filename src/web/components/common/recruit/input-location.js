import { device } from 'styles/break-points';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { locationServices } from '@/services';
import Modal from '../modal';
import { bodyOverflow, removeAccents } from '@/utils/common';
import { ErrorSpan, InputPlaceholder, InputWrapper } from './style';
import { Button, ButtonVariant, InputSelect } from '../form';
import { useWatch } from 'react-hook-form';
import {
  IconActive,
  ListItem,
  ListItemWrapper
} from '@/components/job-apply/sub-modal/option-recruit';
import { ModalFooter } from '../jobseeker/view-profile/style';
import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';

const ModalHeader = styled.div`
  display: flex;
  padding: 16px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
  ${device.down.lg`
    padding: 16px 4px;
  `}
  border-bottom: 1px solid var(--cement-lighter);
`;

const IconBack = styled.button`
  width: 20px;
  height: 20px;
  background-color: white;
  text-align: center;
  transition: all 0.2s;
  cursor: pointer;
  background: url('/icons/arrow-left.svg') center no-repeat;
`;

const CloseIcon = styled.button`
  margin-left: 8px;
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const OptionsContent = styled.div`
  padding: 16px;
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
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
  top: 13px;
  left: 12px;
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
  let newValues = [...formValue];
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

  return (
    <>
      <InputWrapper error={!!errors[item.name]}>
        <InputPlaceholder isShow={inputValue != ''} error={!!errors[item.name]}>
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <InputSelect value={inputValue} handleClick={openLocation} arrowDown />

        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}

        <input {...register(item.name, getValidation())} type="hidden" />
      </InputWrapper>
    </>
  );
};

let MAX_ITEMS = 4;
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

  const formValue = useWatch({ name: item.name, control }) || [];

  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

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
    if (isActive) {
      const value = [...formValue];
      const city = citiesConfig[value[0]];
      if (value.length > 1) {
        let districts = [];
        const districtsId = citiesConfig[city.id]?.childs || [];
        districtsId.forEach(districtId => {
          districts.push(citiesConfig[districtId]);
        });

        setListFindDistricts(districts);
        setSelectedCity(city);
        setOpenDistrict(true);
      }
    }
  }, [isActive]);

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
  useEffect(() => {
    const city = citiesConfig[formValue[0]];
    if (formValue.length > 0) {
      if (city?.parent == 0) {
        MAX_ITEMS = 4;
      } else {
        MAX_ITEMS = 3;
      }
    }
  }, [formValue]);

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
      setValue(item.name, [0]);
      onCloseModal();
      return;
    }

    const districts = [];
    const districtIds = citiesConfig[city.id]?.childs || [];
    districtIds.forEach(districtId => {
      districts.push(citiesConfig[districtId]);
    });

    setOptionsDistricts(districts);
    setListFindDistricts(districts);
    if (city.id !== selectedCity.id) {
      setValue(item.name, [city.id]);
    }

    setOpenDistrict(true);
  };

  const onSelectDistrict = district => {
    let newValues = [...formValue];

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

    // step 3: Nếu không còn Quận/Huyện sẽ set lại Tỉnh/Thành
    if (newValues.length == 0) {
      newValues.push(selectedCity.id);
    }

    setValue(item.name, newValues);
  };

  const handleBack = () => {
    setOpenDistrict(false);
    setOpenCity(true);
    setIsAll(false);
  };

  const searchDistricts = e => {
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
    setIsAll(!isAll);
    setValue(item.name, [selectedCity.id]);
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
            <li
              key={item.id}
              className={getIsActiveCity(item.id) ? 'active' : ''}
              onClick={() => onSelectCity(item)}
            >
              {item.name}
            </li>
          ))}
        </OptionsWrapper>
      </OptionsContent>
    </>
  );

  const isOverMaxOption = formValue?.length >= MAX_ITEMS;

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
          <ListItemWrapper
            onClick={onClickAll}
            className={isAll ? 'activated' : 'disabled'}
            isOverMaxOption={isOverMaxOption}
          >
            <ListItem>Tất cả Quận/Huyện</ListItem>
            <IconActiveAll isActive={isAll} isOverMaxOption={isOverMaxOption} />
          </ListItemWrapper>

          {listFindDistricts.map(item => (
            <ListItemWrapper
              key={item.id}
              onClick={e => onSelectDistrict(item)}
              className={
                getIsActiveDistrict(item.id) ? 'activated' : 'disabled'
              }
              isOverMaxOption={isOverMaxOption}
              isAll={isAll}
            >
              <ListItem>{item.name}</ListItem>
              <IconActive
                isActive={getIsActiveDistrict(item.id)}
                isAll={isAll}
                isOverMaxOption={isOverMaxOption}
              />
            </ListItemWrapper>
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
        headerConfig={
          openDistrict
            ? {
                title: 'Quận/huyện',
                hasBack: true,
                onBack: () => handleBack()
              }
            : { title: 'Tỉnh/thành' }
        }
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
