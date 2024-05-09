import React, { useEffect, useState } from 'react';
import { ModalLocationFilter } from '../style';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { BtnReset, BtnSubmit } from '@/components/listing/filter/modals/style';
import { ModalCities, ModalDistricts } from '../sub-modal/style';
import queryString from 'query-string';
import { useRouter } from 'next/router';

const ModalCandidateLocation = props => {
  const {
    isActive,
    setIsActive,
    reset,
    params,
    citiesConfig,
    setValueInputLocation,
    setValue,
    watch
  } = props;

  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [inputCity, setInputCity] = useState('');
  const [inputDistrict, setInputDistrict] = useState('');
  const [isOpenCitiesModal, setIsOpenCitiesModal] = useState();
  const [isOpenDistrictsModal, setIsOpenDistrictsModal] = useState();
  const [cities, setCities] = useState();
  const [districts, setDistricts] = useState();

  let city = [];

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
        setInputCity(citiesConfig[params.city_id]?.name);
      }

      if (params.city_id == 0) {
        setInputDistrict('');
        setInputCity('');
      } else if (params.district_id.length > 0) {
        const valuesDistrict =
          params.district_id.map(v => citiesConfig[v]?.name) || [];
        setInputDistrict(valuesDistrict.join(', '));
      }

      if (params.city_id && params.district_id.length === 0) {
        setInputDistrict('');
      }
    }
  }, [params.city_id, params.district_id, isActive]);

  useEffect(() => {
    let { city_id, district_id } = queryString.parse(location.hash, {
      parseNumbers: true
    });

    if (district_id === 0) {
      district_id = [];
    }

    if (!Array.isArray(district_id)) {
      district_id = [district_id];
    }

    if (city_id == 0) {
      setValueInputLocation('');
      setValue('city_id', 0);
      setValue('district_id', '');
    } else if (city_id && district_id.length === 0) {
      setValueInputLocation(citiesConfig[city_id]?.name);
      setValue('city_id', city_id);
      setValue('district_id', '');
    } else if (city_id && district_id) {
      const valuesDistrict = district_id.map(v => citiesConfig[v]?.name) || [];
      setValueInputLocation(valuesDistrict.join(', '));
      setValue('city_id', city_id);
      setValue('district_id', district_id);
    }
  }, [router.asPath]);

  //** Functions */
  const onReset = () => {
    setInputCity('');
    setInputDistrict('');
    reset({ ...params, city_id: 0, district_id: 0 });
  };

  const onResetDistrict = () => {
    setInputDistrict('');
    reset({ ...params, district_id: 0 });
  };

  const renderFooter = () => (
    <>
      <BtnReset onClick={onReset}>Đặt lại</BtnReset>
      <BtnSubmit type="submit" form="candidate-location-form">
        Áp dụng
      </BtnSubmit>
    </>
  );

  const handleSubmitDistrict = () => {
    if (Array.isArray(watch('district_id'))) {
      const values = watch('district_id').map(v => citiesConfig[v]?.name) || [];
      setInputDistrict(values.join(', '));
    } else {
      setInputDistrict('');
    }

    setIsOpenDistrictsModal(false);
  };

  const renderFooterDistrict = () => (
    <>
      <BtnReset onClick={onResetDistrict}>Đặt lại</BtnReset>
      <BtnSubmit onClick={handleSubmitDistrict}>Áp dụng</BtnSubmit>
    </>
  );
  return (
    <>
      <Popup
        open={isActive}
        scrollBody
        onClose={() => setIsActive(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        closeWhenClickOutside={
          isOpenCitiesModal || isOpenDistrictsModal ? false : true
        }
        height={isMobile ? '100%' : '663px'}
        headerConfig={{ title: 'Địa điểm' }}
        footer={renderFooter()}
        body={
          <ModalLocationFilter
            {...props}
            inputCity={inputCity}
            inputDistrict={inputDistrict}
            setIsOpenCitiesModal={setIsOpenCitiesModal}
            setIsOpenDistrictsModal={setIsOpenDistrictsModal}
          />
        }
      />

      <Popup
        open={isOpenCitiesModal}
        scrollBody
        onClose={() => setIsOpenCitiesModal(false)}
        type={isMobile ? PopupType.subModal : PopupType.center}
        height={isMobile ? '100%' : '663px'}
        headerConfig={{ title: 'Tỉnh thành' }}
        isSubModal
        body={
          <ModalCities
            {...props}
            isActive={isOpenCitiesModal}
            setActive={setIsOpenCitiesModal}
            setValueCity={setInputCity}
            setValueDistrict={setInputDistrict}
            cities={cities}
            setDistricts={setDistricts}
          />
        }
      />

      <Popup
        open={isOpenDistrictsModal}
        scrollBody
        onClose={() => setIsOpenDistrictsModal(false)}
        type={isMobile ? PopupType.subModal : PopupType.center}
        height={isMobile ? '100%' : '663px'}
        headerConfig={{ title: 'Quận huyện' }}
        footer={renderFooterDistrict()}
        isSubModal
        body={
          <ModalDistricts
            {...props}
            isActive={isOpenDistrictsModal}
            setActive={setIsOpenDistrictsModal}
            setValueDistrict={setInputDistrict}
            districts={districts}
            citiesConfig={citiesConfig}
          />
        }
      />
    </>
  );
};

export default ModalCandidateLocation;
