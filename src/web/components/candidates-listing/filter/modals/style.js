import {
  BtnReset,
  BtnSubmit,
  InputPlaceholder,
  ModalHeader
} from '@/components/listing/filter/modals/style';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { candidatesFilter } from '../../data';
import { BlockDetail, InputRender } from '@/components/job-apply/info';
import { useEffect, useState } from 'react';
import CandidatesSubFilter from './sub-modal';
import { InputSelect } from '@/components/common/form';
import Modal from '@/components/common/modal';
import { ModalCities, ModalDistricts } from './sub-modal/style';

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

export const ModalFilter = props => {
  const { setIsActive, jobConfig, setParams, params } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const {
    handleSubmit,
    setValue,
    getValues,
    register,
    control,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: 'onBlur'
  });

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);

  //** Effects */
  //** Functions */
  const onSubmit = data => {
    setParams({ ...params, ...data });
  };

  const onReset = () => {};

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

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
          {candidatesFilter.map(ele => (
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
          ))}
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
  border-radius: 8px;
  transition: all 0.1s;
  height: 51px;
  position: relative;
`;

export const ModalLocationFilter = props => {
  const {
    setIsActive,
    citiesConfig,
    setParams,
    params,
    isActive,
    item,
    valueCity,
    setValueCity,
    valueDistrict,
    setValueDistrict
  } = props;

  const {
    handleSubmit,
    setValue,
    getValues,
    register,
    control,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: 'onBlur'
  });

  let city = [];

  const [isDisable, setIsDisable] = useState(item.group_name ? false : true);
  const [cities, setCities] = useState();
  const [districts, setDistricts] = useState();

  const [isOpenCitiesModal, setIsOpenCitiesModal] = useState();
  const [isOpenDistrictsModal, setIsOpenDistrictsModal] = useState();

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

  //** Functions */
  const onSubmit = data => {
    setParams({ ...params });
    setIsActive(false);
  };

  const onReset = () => {};

  const openCitiesModal = () => {
    setIsOpenCitiesModal(true);
  };

  const openDistrictsModal = () => {
    setIsOpenDistrictsModal(true);
  };

  console.log('item: ', item.group_name);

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
              <InputWrapper onClick={openCitiesModal}>
                <InputPlaceholder isShow={valueCity != ''}>
                  Tỉnh / thành <span>*</span>
                </InputPlaceholder>

                <InputSelect value={valueCity} isDisable={isDisable} />
              </InputWrapper>

              <InputWrapper
                isDisable={valueCity != '' ? false : true}
                onClick={openDistrictsModal}
              >
                <InputPlaceholder
                  isShow={valueDistrict != ''}
                  className={valueCity != '' ? '' : 'disable'}
                >
                  Quận / huyện <span>*</span>
                </InputPlaceholder>

                <InputSelect
                  value={valueDistrict}
                  isDisable={valueCity != '' ? false : true}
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

      {isOpenCitiesModal && (
        <Modal
          isActive={isOpenCitiesModal}
          setActive={setIsOpenCitiesModal}
          mobileFull={true}
          cssBody={`
            max-width: 522px;
          `}
          renderContent={() => {
            return (
              <ModalCities
                isActive={isOpenCitiesModal}
                setActive={setIsOpenCitiesModal}
                cities={cities}
                setValueCity={setValueCity}
                setValueDistrict={setValueDistrict}
                setParams={setParams}
                params={params}
                setDistricts={setDistricts}
                citiesConfig={citiesConfig}
              />
            );
          }}
        />
      )}

      {isOpenDistrictsModal && (
        <Modal
          isActive={isOpenDistrictsModal}
          setActive={setIsOpenDistrictsModal}
          mobileFull={true}
          cssBody={`
            max-width: 522px;
          `}
          renderContent={() => {
            return (
              <ModalDistricts
                isActive={isOpenDistrictsModal}
                setActive={setIsOpenDistrictsModal}
                districts={districts}
                setParams={setParams}
                params={params}
                setValueDistrict={setValueDistrict}
              />
            );
          }}
        />
      )}
    </>
  );
};
