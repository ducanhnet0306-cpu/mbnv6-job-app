import React, { useEffect, useState } from 'react';
import {
  BusinessFilterCommon,
  BusinessFilterWrapper,
  ResetButton
} from './style';
import FilterInput from './input';
import { LineHR } from '@/components/common';
import { useAppContext } from '@/context';

const BusinessFilter = ({
  params,
  setParams,
  jobConfig,
  citiesConfig,
  disabled,
  defaultValues
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [cities, setCities] = useState([]);

  //----------------------Effects-----------------------
  useEffect(() => {
    if (citiesConfig) {
      let city = [];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        city.push(citiesConfig[cityId]);
      });
      setCities(city);
    }
  }, [citiesConfig]);

  //----------------------Functions-----------------------
  const onChangeCheckbox = (name, value) => {
    const existedValueRemoved = params[name].filter(i => i !== value);
    if (params[name].includes(value)) {
      setParams({ ...params, [name]: existedValueRemoved });
    } else {
      if (params[name].length < 3) {
        setParams({ ...params, [name]: [...params[name], value] });
      }
    }
  };

  const onChangeRadio = (name, value) => {
    setParams({ ...params, [name]: value });
  };

  const onChangeInput = (name, value) => {
    setParams({ ...params, [name]: value });
  };

  const onResetValues = () => {
    setParams(defaultValues);
  };

  return (
    <BusinessFilterWrapper>
      <FilterInput
        title={'Tìm doanh nghiệp'}
        placeholder={'Nhập tên doanh nghiệp'}
        onChange={onChangeInput}
        params={params}
        name={'keyword'}
        isShowTitle={!isMobile}
        suffixIcon={isMobile && '/icons/32/search-icon.svg'}
      />

      <LineHR className="pc-only" />

      <BusinessFilterCommon
        params={params}
        onChangeCheckbox={onChangeCheckbox}
        onChangeRadio={onChangeRadio}
        onChangeInput={onChangeInput}
        jobConfig={jobConfig}
        cities={cities}
        showDevice="pc-only"
      />

      <LineHR className="pc-only" />

      <ResetButton
        onClick={onResetValues}
        disabled={disabled}
        className="pc-only"
      >
        {disabled ? (
          <img
            src="/icons/24/reset-icon-disabled.svg"
            alt=""
            width={24}
            height={24}
          />
        ) : (
          <img src="/icons/24/reset-icon.svg" alt="" width={24} height={24} />
        )}

        <span>Đặt lại</span>
      </ResetButton>
    </BusinessFilterWrapper>
  );
};

export default BusinessFilter;
