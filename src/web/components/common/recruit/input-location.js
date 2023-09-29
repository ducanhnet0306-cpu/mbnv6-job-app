import { device } from 'styles/break-points';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { locationServices } from '@/services';
import Modal from '../modal';
import { removeAccents } from '@/utils/common';
import { ErrorSpan, InputPlaceholder, InputWrapper } from './style';
import { InputSelect } from '../form';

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

/** Input name unique RHF. */
const hiddenInputName = '_location';
export const InputLocation = ({
  errors,
  item,
  setValue,
  getValues,
  register
}) => {
  const [cities, setCities] = useState([]);
  const [openDistrict, setOpenDistrict] = useState(false);
  const [citiesConfig, setCitiesConfig] = useState({});
  const [openCity, setOpenCity] = useState(false);
  const [hasSearch, setHasSearch] = useState(false);
  const [options, setOptions] = useState([]);
  const [listFind, setListFind] = useState([]);
  // Cờ xác định đã select option chưa?
  const [selected, setSelected] = useState(false);

  let [city_id, district_id] = getValues(['city_id', 'district_id']);

  useEffect(() => {
    getCitiesConfig();
  }, []);

  useEffect(() => {
    const hiddenInputValue = district_id > 0 ? district_id : city_id;
    setValue(hiddenInputName, hiddenInputValue);
  }, [city_id, district_id]);

  useEffect(() => {
    if (citiesConfig) {
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        cities.push(citiesConfig[cityId]);
      });
      setCities(cities);

      setValue('city_id', 0);
      setValue('district_id', 0);
    }
  }, [citiesConfig]);

  useEffect(() => {
    if (openCity && cities.length > 0) {
      setHasSearch(cities.length > 10);
      setOptions(cities);
      setListFind(cities);
    }
  }, [openCity, cities]);

  const getCitiesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      setCitiesConfig(resp.data);
    }
  };

  const onSelectDistrict = district => {
    setValue('district_id', district.id);
    onCloseModal();
  };

  const onSelectCity = city => {
    setSelected(true);
    if (city.id === 0) {
      setValue('city_id', 0);
      setValue('district_id', 0);
      onCloseModal();
      return;
    }

    const districts = [{ id: 0, name: 'Tất cả quận/ huyện' }];
    const districtIds = citiesConfig[city.id]?.childs || [];
    districtIds.forEach(districtId => {
      districts.push(citiesConfig[districtId]);
    });

    setOptions(districts);
    setListFind(districts);
    setValue('city_id', city.id);

    setOpenDistrict(true);
  };

  const handleBack = () => {
    setOpenDistrict(false);
    setOptions(cities);
    setListFind(cities);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listFinding = options.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListFind(listFinding);
  };

  const onCloseModal = e => {
    setOpenCity(false);
    setOpenDistrict(false);

    e?.preventDefault();
  };

  const getIsActive = id => (openDistrict ? district_id : city_id) === id;

  const getInputValue = () => {
    if (district_id > 0) {
      return citiesConfig[district_id]?.name;
    }

    if (city_id > 0) {
      return citiesConfig[city_id]?.name;
    }

    return selected ? 'Toàn quốc' : '';
  };

  const onSelect = item => {
    if (openDistrict) {
      onSelectDistrict(item);
    } else {
      onSelectCity(item);
    }
  };

  const modalLabel = openDistrict ? 'Quận/Huyện' : 'Tỉnh/Thành';

  const inputValue = getInputValue();

  const getValidation = () => {
    const validation = {};
    if (item.is_required) {
      validation.validate = v =>
        v > 0 || `Vui lòng chọn ${item.message || item.label}`;
    }
    return validation;
  };

  return (
    <>
      <InputWrapper error={!!errors[hiddenInputName]}>
        <InputPlaceholder
          isShow={inputValue != ''}
          error={!!errors[hiddenInputName]}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <InputSelect
          value={inputValue}
          handleClick={() => setOpenCity(true)}
          arrowDown
        />

        {errors[hiddenInputName] && (
          <ErrorSpan>{errors[hiddenInputName].message}</ErrorSpan>
        )}

        <input {...register(hiddenInputName, getValidation())} type="hidden" />
      </InputWrapper>

      <Modal
        isActive={openCity || openDistrict}
        setActive={onCloseModal}
        mobileFull
        cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
        closeWhenClickOutside={false}
        renderContent={() => (
          <>
            <ModalHeader>
              {openDistrict ? <IconBack onClick={handleBack} /> : <span />}
              <p>{`Chọn ${modalLabel}`}</p>
              <CloseIcon onClick={onCloseModal} />
            </ModalHeader>

            <OptionsContent>
              {hasSearch && (
                <InputWrapper>
                  <ButtonSearch type="button" />
                  <InputSearch
                    type="text"
                    placeholder={`Tìm ${modalLabel}`}
                    onChange={search}
                  />
                </InputWrapper>
              )}

              <OptionsWrapper>
                {listFind.map(item => (
                  <li
                    key={item.id}
                    className={getIsActive(item.id) ? 'active' : ''}
                    onClick={() => onSelect(item)}
                  >
                    {item.name}
                  </li>
                ))}
              </OptionsWrapper>
            </OptionsContent>
          </>
        )}
      />
    </>
  );
};
