import React, { useEffect, useState } from 'react';
import {
  BusinessFilterCommon,
  BusinessFilterMobileWrapper,
  BusinessFilterWrapper,
  ButtonFilterMobile,
  FooterWrapper,
  ResetButton
} from './style';
import FilterInput from './input';
import { LineHR } from '@/components/common';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '@/components/common/popup';
import { Button, ButtonVariant } from '@/components/common/form';

const BusinessFilter = ({
  params,
  setParams,
  jobConfig,
  citiesConfig,
  disabled,
  defaultValues,
  fetchData
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [cities, setCities] = useState([]);
  const [openFilter, setOpenFilter] = useState(false);

  const countLocation = params.location.length > 0 ? 1 : 0;
  const count =
    +params.partner_types.length +
    +params.org_type_ids.length +
    +params.org_size_ids.length +
    countLocation;

  //----------------------Effects-----------------------
  useEffect(() => {
    if (citiesConfig) {
      let city = [];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        city.push(citiesConfig[cityId]?.name);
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

  const onSubmit = () => {
    fetchData(params);
    setOpenFilter(false);
  };

  return (
    <BusinessFilterWrapper>
      <FilterInput
        title={'Tìm doanh nghiệp'}
        placeholder={'Nhập tên doanh nghiệp'}
        onChange={onChangeInput}
        params={params}
        name={'keyword'}
        suffixIcon={'/icons/32/search-icon.svg'}
        fetchData={fetchData}
      />

      <ButtonFilterMobile onClick={() => setOpenFilter(true)}>
        <img src="/icons/20/filter-icon.svg" alt="" width={20} height={20} />
        <span>Lọc doanh nghiệp</span>
      </ButtonFilterMobile>

      <LineHR className="pc-only" />

      <BusinessFilterCommon
        params={params}
        onChangeCheckbox={onChangeCheckbox}
        onChangeRadio={onChangeRadio}
        onChangeInput={onChangeInput}
        jobConfig={jobConfig}
        cities={cities}
        showDevice="pc-only"
        fetchData={fetchData}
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

      {openFilter && (
        <Popup
          open
          scrollBody
          onClose={() => setOpenFilter(false)}
          type={PopupType.mobileFull}
          headerConfig={{ title: 'Lọc doanh nghiệp' }}
          body={
            <BusinessFilterMobileWrapper>
              <BusinessFilterCommon
                params={params}
                onChangeCheckbox={onChangeCheckbox}
                onChangeRadio={onChangeRadio}
                onChangeInput={onChangeInput}
                jobConfig={jobConfig}
                cities={cities}
                showDevice="mobile-only"
                fetchData={fetchData}
              />
            </BusinessFilterMobileWrapper>
          }
          footer={
            <FooterWrapper>
              <Button
                variant={ButtonVariant.outline}
                onClick={onResetValues}
                disabled={disabled}
              >
                <img
                  src="/icons/24/reset-icon.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                Đặt lại
              </Button>
              <Button variant={ButtonVariant.solidBlue} onClick={onSubmit}>
                Áp dụng {count > 0 && `(${Math.floor(count)})`}
              </Button>
            </FooterWrapper>
          }
        />
      )}
    </BusinessFilterWrapper>
  );
};

export default BusinessFilter;
