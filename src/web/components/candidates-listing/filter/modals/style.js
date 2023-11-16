import {
  BtnReset,
  BtnSubmit,
  InputPlaceholder,
  ModalHeader
} from '@/components/listing/filter/modals/style';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import styled from 'styled-components';
import { candidatesFilter } from '../../data';
import { BlockDetail } from '@/components/job-apply/info';
import { Fragment, useEffect, useState } from 'react';
import { InputSelect } from '@/components/common/form';
import Modal from '@/components/common/modal';
import { ModalCities, ModalDistricts } from './sub-modal/style';
import { InputItem } from '@/components/common/recruit';
import queryString from 'query-string';
import { InputRender } from '@/components/common/recruit/input-render';
import { CandidatesSubFilter } from './sub-modal';

const fieldRenderBox = ['job_types', 'job_contract_type', 'changed_at'];
const fieldRenderItem = [
  'education',
  'experience',
  'gender',
  'is_ready',
  'is_satisfied'
];

const ModalInputWrapper = styled.div`
  padding: 16px 16px;
  position: relative;
  margin-right: 5px;
  height: 620px;

  ${device.down.md`
    max-height: 70vh;
  `}
`;

const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;
  display: flex;
  gap: 8px;

  ${device.up.lg`
    padding: 12px 16px 24px 16px;
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
  `}
  ${device.down.lg`
    width: 100%;
    position: fixed;
    padding: 8px 8px 24px 8px;
  `}
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const defaultValue = {
  changed_at: 0,
  education: 0,
  experience: 0,
  gender: 0,
  is_ready: 0,
  is_satisfied: 0,
  job_contract_type: 0,
  job_types: 0
};

export const ModalFilter = props => {
  const {
    setIsActive,
    jobConfig,
    setParams,
    params,
    handleSubmit,
    setValue,
    getValues,
    register,
    control,
    clearErrors,
    reset
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);

  //** Effects */
  useEffect(() => {
    if (params) {
      reset(params);
    }
  }, []);

  //** Functions */
  const onSubmit = data => {
    setParams({ ...params, ...data });
    setIsActive(false);
  };

  const onReset = () => {
    reset(defaultValue);
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const listAll = candidatesFilter.map(ele => {
    if (fieldRenderBox.includes(ele.name)) {
      return (
        <BlockDetail key={ele.id}>
          <InputRender
            item={ele}
            setValue={setValue}
            getValues={getValues}
            register={register}
            jobConfig={jobConfig}
            control={control}
            openOptions={openOptions}
          />
        </BlockDetail>
      );
    }

    if (fieldRenderItem.includes(ele.name)) {
      return (
        <Fragment key={ele.id}>
          <InputItem
            item={ele}
            setValue={setValue}
            register={register}
            getValues={getValues}
            jobConfig={jobConfig}
            control={control}
          />
        </Fragment>
      );
    }
  });

  return (
    <>
      <ModalHeader
        label={isMobile ? 'Lọc nâng cao' : 'Bộ lọc'}
        isAll={true}
        onClose={() => setIsActive(false)}
      />

      <ModalInputWrapper className="mb-scroll-y">
        <form
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
          id="candidate-form"
        >
          <Stack>{listAll}</Stack>
        </form>
      </ModalInputWrapper>

      <ModalFooter>
        <BtnReset onClick={onReset}>Đặt lại</BtnReset>
        <BtnSubmit type="submit" form="candidate-form">
          Áp dụng
        </BtnSubmit>
      </ModalFooter>

      {activeOption && (
        <CandidatesSubFilter
          active={activeOption}
          setActive={setActiveOption}
          jobConfig={jobConfig}
          setValue={setValue}
          getValues={getValues}
          itemActive={itemActive}
          clearErrors={clearErrors}
          reset={reset}
        />
      )}
    </>
  );
};

const LocationWrapper = styled.div`
  ${device.down.md`
    height: 60vh;
  `}

  h3 {
    font-size: 15px;
    line-height: 22.5px;
    font-weight: 700;
  }
`;

const LocationItem = styled.div`
  height: 100%;
`;

const InputWrapper = styled.div`
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 4px;
  outline: none;
  background-color: ${props => (props.isDisable ? '#f4f3f6' : '#ffffff')};
  border: 1px solid var(--cement-light);
  border-radius: 4px;
  transition: all 0.1s;
  height: 51px;
  position: relative;
  cursor: ${props => props.isDisable && 'not-allowed'};
`;

export const ModalLocationFilter = props => {
  const {
    isActive,
    setIsActive,
    citiesConfig,
    setParams,
    params,
    item,
    setValueInputLocation,
    handleSubmit,
    setValue,
    reset,
    watch
  } = props;

  let city = [];

  const [cities, setCities] = useState();
  const [districts, setDistricts] = useState();
  const [isOpenCitiesModal, setIsOpenCitiesModal] = useState();
  const [isOpenDistrictsModal, setIsOpenDistrictsModal] = useState();
  const [inputCity, setInputCity] = useState('');
  const [inputDistrict, setInputDistrict] = useState('');

  //** Effects */
  useEffect(() => {
    if (citiesConfig) {
      city = [{ id: 0, name: 'Toàn quốc' }];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        city.push(citiesConfig[cityId]);
      });
      setCities(city);
    }
  }, [citiesConfig]);

  useEffect(() => {
    if (isActive) {
      if (params.city_id == citiesConfig[params.city_id].id) {
        setInputCity(citiesConfig[params.city_id].name);
      }

      if (params.city_id == 0) {
        setInputDistrict('');
        setInputCity('');
      } else if (params.district_id == citiesConfig[params.district_id].id) {
        setInputDistrict(citiesConfig[params.district_id].name);
      }

      if (params.city_id && params.district_id == 0) {
        setInputDistrict('');
      }
    }
  }, [params.city_id, params.district_id, isActive]);

  useEffect(() => {
    if (isActive) {
      if (inputCity && inputDistrict) {
        setValueInputLocation(inputDistrict);
      } else if (inputCity == '') {
        setValueInputLocation('');
      } else {
        setValueInputLocation(inputCity);
      }
    }
  }, [isActive]);

  useEffect(() => {
    const { city_id, district_id } = queryString.parse(location.hash, {
      parseNumbers: true
    });
    if (city_id) {
      if (city_id == 0) {
        setValueInputLocation('');
        setValue('city_id', 0);
        setValue('district_id', '');
      } else if (city_id && district_id == 0) {
        setValueInputLocation(citiesConfig[city_id].name);
        setValue('city_id', city_id);
        setValue('district_id', '');
      } else {
        setValueInputLocation(citiesConfig[district_id].name);
        setValue('city_id', city_id);
        setValue('district_id', district_id);
      }
    }
  }, []);

  //** Functions */
  const onSubmit = data => {
    setParams({ ...params, ...data });
    if (inputCity && inputDistrict) {
      setValueInputLocation(inputDistrict);
    } else {
      setValueInputLocation(inputCity);
    }

    setIsActive(false);
  };

  const onReset = () => {
    setInputCity('');
    setInputDistrict('');
    reset({ ...params, city_id: 0, district_id: 0 });
  };

  const openCitiesModal = () => {
    setIsOpenCitiesModal(true);
  };

  const openDistrictsModal = () => {
    setIsOpenDistrictsModal(true);
  };

  return (
    <>
      <ModalHeader
        label="Địa điểm"
        isAll={true}
        onClose={() => setIsActive(false)}
      />

      <ModalInputWrapper className="mb-scroll-y">
        <form
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
          id="candidate-location-form"
        >
          <LocationWrapper>
            <h3>Chọn địa điểm</h3>
            <LocationItem>
              <InputWrapper>
                <InputPlaceholder isShow={inputCity != ''}>
                  Tỉnh / thành <span>*</span>
                </InputPlaceholder>

                <InputSelect value={inputCity} handleClick={openCitiesModal} />
              </InputWrapper>

              <InputWrapper isDisable={inputCity != '' ? false : true}>
                <InputPlaceholder
                  isShow={inputDistrict != ''}
                  className={inputCity != '' ? '' : 'disable'}
                >
                  Quận / huyện <span>*</span>
                </InputPlaceholder>

                <InputSelect
                  value={inputDistrict}
                  isDisable={inputCity != '' ? false : true}
                  handleClick={openDistrictsModal}
                />
              </InputWrapper>
            </LocationItem>
          </LocationWrapper>
        </form>
      </ModalInputWrapper>

      <ModalFooter>
        <BtnReset onClick={onReset}>Đặt lại</BtnReset>
        <BtnSubmit type="submit" form="candidate-location-form">
          Áp dụng
        </BtnSubmit>
      </ModalFooter>

      <Modal
        isActive={isOpenCitiesModal}
        setActive={setIsOpenCitiesModal}
        mobileFull={true}
        cssBody={`
            max-width: 522px;
          `}
        alignCenter={true}
        renderContent={() => {
          return (
            <ModalCities
              isActive={isOpenCitiesModal}
              setActive={setIsOpenCitiesModal}
              cities={cities}
              setValueCity={setInputCity}
              setValueDistrict={setInputDistrict}
              setDistricts={setDistricts}
              citiesConfig={citiesConfig}
              setValue={setValue}
              params={params}
              watch={watch}
            />
          );
        }}
      />

      <Modal
        isActive={isOpenDistrictsModal}
        setActive={setIsOpenDistrictsModal}
        mobileFull={true}
        cssBody={`
            max-width: 522px;
          `}
        alignCenter={true}
        renderContent={() => {
          return (
            <ModalDistricts
              isActive={isOpenDistrictsModal}
              setActive={setIsOpenDistrictsModal}
              districts={districts}
              setValueDistrict={setInputDistrict}
              citiesConfig={citiesConfig}
              setValue={setValue}
              params={params}
              watch={watch}
            />
          );
        }}
      />
    </>
  );
};
