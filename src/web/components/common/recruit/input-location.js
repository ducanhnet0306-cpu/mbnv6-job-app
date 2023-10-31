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
  margin-bottom: 30px;
`;

const OptionsWrapper = styled.ul`
  list-style: none;
  height: calc(556px - 63px);
  overflow-y: auto;
  padding-right: 8px;
  ${device.down.lg`
    height: calc(70vh - 100px);
  `}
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
  setValue,
  getValues,
  control,
  register,
  citiesConfig
}) => {
  const [cities, setCities] = useState([]);
  const [openDistrict, setOpenDistrict] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  const [hasSearch, setHasSearch] = useState(false);
  const [optionsCities, setOptionsCities] = useState([]);
  const [listFindCities, setListFindCities] = useState([]);
  const [optionsDistricts, setOptionsDistricts] = useState([]);
  const [listFindDistricts, setListFindDistricts] = useState([]);
  const [selectedCity, setSelectedCity] = useState({});
  const [inputValue, setInputValue] = useState('');
  const [isAll, setIsAll] = useState(false);

  // Cờ xác định đã select option chưa?
  const [selected, setSelected] = useState(false);

  const formValue = useWatch({ name: item.name, control }) || [];

  useEffect(() => {
    if (formValue?.length > 0 && Object.keys(citiesConfig).length > 0) {
      const city = citiesConfig[formValue[0]];
      if (city) {
        if (formValue.length > 1) {
          // city.parent !== 0 => Là Quận/Huyện
          if (city.parent !== 0) {
            const selectedCity = citiesConfig[city.parent];
            setSelectedCity(selectedCity);
          }
        } else {
          // city.parent == 0 => Là Tỉnh/Thành
          if (city.parent == 0) {
            const selectedCity = city;
            setSelectedCity(selectedCity);
          }
        }
      }

      triggerInputValue(formValue, citiesConfig);
    }
  }, [formValue, citiesConfig]);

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
    if (!openCity) {
      bodyOverflow(true);
    }
  }, [openCity]);

  const triggerInputValue = (formValue, citiesConfig) => {
    if (Array.isArray(formValue)) {
      const values = formValue.map(v => citiesConfig[v]?.name) || [];
      setInputValue(values.join(', '));
    }
  };

  const onSelectDistrict = district => {
    let newValues = [...formValue];

    // step 1: Remove Tỉnh/Thành
    const city = citiesConfig[formValue[0]];
    if (city?.parent == 0) {
      newValues.shift();
    }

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

  const onSelectCity = city => {
    setSelected(true);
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

  const handleBack = () => {
    setOpenDistrict(false);
    setOpenCity(true);
    setIsAll(false);
  };

  const searchCities = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = optionsCities.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListFindCities(listFinding);
  };

  const searchDistricts = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = optionsDistricts.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListFindDistricts(listFinding);
  };

  const onCloseModal = e => {
    setOpenCity(false);
    setOpenDistrict(false);
    e?.preventDefault();
  };

  const getIsActiveDistricts = id => {
    const city = citiesConfig[formValue[0]];
    if (city?.parent > 0) {
      if (formValue.length <= 3) {
        return formValue.includes(id);
      } else {
        return false;
      }
    } else {
      return id == formValue[0];
    }
  };

  const getIsActiveCity = id => {
    return id == selectedCity.id;
  };

  const getValidation = () => {
    const validation = {};
    if (item.is_required) {
      validation.validate = v =>
        v?.length > 0 || `Vui lòng chọn ${item.message || item.label}`;
    }
    return validation;
  };

  const onClickAll = () => {
    setIsAll(!isAll);
    setValue(item.name, [selectedCity.id]);
  };

  const openLocation = () => {
    const value = [...formValue];
    const city = citiesConfig[value[0]];

    if (city?.parent > 0) {
      let districts = [];
      const districtId = citiesConfig[city.parent]?.childs || [];
      districtId.forEach(districtId => {
        districts.push(citiesConfig[districtId]);
      });
      setListFindDistricts(districts);
      setSelectedCity(citiesConfig[city.parent]);
      setOpenDistrict(true);
    } else {
      setOpenCity(true);
    }
  };

  const isOverMaxOption = formValue?.length >= 3;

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

      {/** Tỉnh/Thành */}
      <Modal
        isActive={openCity}
        isActiveSubModal={openCity}
        setActive={() => setOpenCity(false)}
        mobileFull
        cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
        closeWhenClickOutside={openDistrict ? false : true}
        renderContent={() => (
          <>
            <ModalHeader>
              <div></div>
              <p>{`Chọn Tỉnh/Thành`}</p>
              <CloseIcon type="button" onClick={() => setOpenCity(false)} />
            </ModalHeader>

            <OptionsContent>
              {hasSearch && (
                <InputWrapperLocation>
                  <ButtonSearch type="button" />
                  <InputSearch
                    type="text"
                    placeholder={`Tìm Tỉnh/Thành`}
                    onChange={searchCities}
                  />
                </InputWrapperLocation>
              )}

              <OptionsWrapper>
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
        )}
      />

      {/** Quận/Huyện */}
      <Modal
        isActive={openDistrict}
        isActiveSubModal={openDistrict}
        setActive={() => setOpenDistrict(false)}
        mobileFull
        cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
        closeWhenClickOutside={openCity ? true : false}
        renderContent={() => (
          <>
            <ModalHeader>
              {openDistrict ? <IconBack onClick={handleBack} /> : <span />}
              <p>{`Chọn Quận/Huyện`}</p>
              <CloseIcon type="button" onClick={onCloseModal} />
            </ModalHeader>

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

              <OptionsWrapper>
                <ListItemWrapper
                  onClick={onClickAll}
                  className={isAll ? 'activated' : 'disabled'}
                  isOverMaxOption={isOverMaxOption}
                >
                  <ListItem>Tất cả Quận/Huyện</ListItem>

                  <IconActiveAll
                    isActive={isAll}
                    isOverMaxOption={isOverMaxOption}
                  />
                </ListItemWrapper>
                {listFindDistricts.map(item => (
                  <ListItemWrapper
                    key={item.id}
                    onClick={() => onSelectDistrict(item)}
                    className={
                      getIsActiveDistricts(item.id) ? 'activated' : 'disabled'
                    }
                    isOverMaxOption={isOverMaxOption}
                    isAll={isAll}
                  >
                    <ListItem>{item.name}</ListItem>

                    <IconActive
                      isActive={getIsActiveDistricts(item.id)}
                      isAll={isAll}
                      isOverMaxOption={isOverMaxOption}
                    />
                  </ListItemWrapper>
                ))}
              </OptionsWrapper>
            </OptionsContent>

            <ModalFooter>
              <Button
                type="button"
                variant={ButtonVariant.solidBlue}
                onClick={onCloseModal}
              >
                Xác nhận
              </Button>
            </ModalFooter>
          </>
        )}
      />
    </>
  );
};
