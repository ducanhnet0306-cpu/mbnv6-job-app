import React, { useEffect, useState } from 'react';
import {
  BusinessFilterCommon,
  BusinessFilterMobileWrapper,
  BusinessFilterWrapper,
  ButtonFilterMobile,
  FooterWrapper,
  ResetButton
} from './style';
import { LineHR } from '@/components/common';
import Popup, { PopupType } from '@/components/common/popup';
import { Button, ButtonVariant } from '@/components/common/form';
import { orgServices } from '@/services';
import FilterInputCompanies from './input-companies';
import { useAppContext } from '@/context';

const BusinessFilter = ({
  params,
  setParams,
  jobConfig,
  citiesConfig,
  disabled,
  defaultValues,
  fetchData,
  loading,
  getDisabled
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  // params này dùng để hiển thị giá trị khi ở mobile
  const [displayParams, setDisplayParams] = useState(defaultValues);
  const [cities, setCities] = useState([]);
  const [openFilter, setOpenFilter] = useState(false);
  const [suggestOrgName, setSuggestOrgName] = useState([]);
  const [valueInputCompanies, setValueInputCompanies] = useState('');

  // Đây sẽ là đếm số filter được áp dụng ở nút Lọc
  const countLocation = params.location.length > 0 ? 1 : 0;
  const count =
    +params.org_sizes.length +
    +params.org_industries.length +
    +params.org_type_filter.length +
    countLocation;

  // Đây sẽ là đếm số filter được áp dụng ở trong popup (Nút Áp dụng).
  const countLocationDisplay = displayParams.location.length > 0 ? 1 : 0;
  const countDisplay =
    +displayParams.org_sizes.length +
    +displayParams.org_industries.length +
    +displayParams.org_type_filter.length +
    countLocationDisplay;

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

  // Gọi API lấy danh sách gợi ý tên doanh nghiệp khi params.keyword thay đổi với độ trễ 500ms
  useEffect(() => {
    if (valueInputCompanies) {
      const debouncing = setTimeout(() => {
        fetchSuggestOrgName(valueInputCompanies);
      }, 500);

      return () => clearTimeout(debouncing);
    }
  }, [valueInputCompanies]);

  useEffect(() => {
    if (!disabled && openFilter) {
      setDisplayParams(params);
    }
  }, [disabled, openFilter]);

  //----------------------Functions-----------------------
  const onChangeCheckbox = (name, value) => {
    if (!loading) {
      if (isMobile) {
        const existedValueRemoved = displayParams[name].filter(
          i => i !== value
        );
        if (displayParams[name].includes(value)) {
          setDisplayParams({
            ...displayParams,
            [name]: existedValueRemoved,
            keyword: '',
            page: 1
          });
        } else {
          if (displayParams[name].length < 3) {
            setDisplayParams({
              ...displayParams,
              [name]: [...displayParams[name], value],
              keyword: '',
              page: 1
            });
          }
        }
        setValueInputCompanies('');
      } else {
        const existedValueRemoved = params[name].filter(i => i !== value);
        if (params[name].includes(value)) {
          setParams({
            ...params,
            [name]: existedValueRemoved,
            keyword: '',
            page: 1
          });
        } else {
          if (params[name].length < 3) {
            setParams({
              ...params,
              [name]: [...params[name], value],
              keyword: '',
              page: 1
            });
          }
        }
        setValueInputCompanies('');
      }
    }
  };

  const onChangeRadio = (name, value) => {
    if (!loading) {
      if (isMobile) {
        setDisplayParams({
          ...displayParams,
          [name]: value,
          keyword: '',
          page: 1
        });
      } else {
        setParams({ ...params, [name]: value, keyword: '', page: 1 });
        setValueInputCompanies('');
      }
    }
  };

  const onChangeInput = (name, value) => {
    if (!loading) {
      if (isMobile) {
        setDisplayParams({ ...displayParams, [name]: value });
      } else {
        setParams({ ...params, [name]: value });
      }
    }
  };

  const onResetValues = () => {
    setParams(defaultValues);
    setValueInputCompanies('');
    if (!disabled && params.keyword) {
      fetchData(defaultValues);
    }
  };

  const onResetValueMobile = () => {
    setDisplayParams(defaultValues);
  };

  const onSubmit = () => {
    fetchData({ ...displayParams, keyword: '', page: 1 });
    setParams({ ...displayParams, keyword: '', page: 1 });
    setValueInputCompanies('');
    setOpenFilter(false);
  };

  //Function lấy danh sách gợi ý tên doanh nghiệp
  const fetchSuggestOrgName = async keyword => {
    const resp = await orgServices.getOrganizationSuggestions({ q: keyword });
    if (resp.success) {
      setSuggestOrgName(resp.data);
    }
  };

  const onCloseFilter = () => {
    setOpenFilter(false);
    setDisplayParams(defaultValues);
  };

  const disabledDisplay = !getDisabled(displayParams);

  return (
    <BusinessFilterWrapper>
      <FilterInputCompanies
        title={'Tìm doanh nghiệp'}
        placeholder={'Nhập tên doanh nghiệp'}
        valueInput={valueInputCompanies}
        setValue={setValueInputCompanies}
        params={params}
        setParams={setParams}
        name={'keyword'}
        suffixIcon={'/icons/32/search-icon.svg'}
        fetchData={fetchData}
        suggestData={suggestOrgName}
        defaultValues={defaultValues}
      />

      <ButtonFilterMobile onClick={() => setOpenFilter(true)}>
        <img src="/icons/20/filter-icon.svg" alt="" width={20} height={20} />
        <span>Lọc doanh nghiệp {count > 0 && `(${Math.floor(count)})`}</span>
      </ButtonFilterMobile>

      <LineHR className="pc-only" />

      <BusinessFilterCommon
        params={params}
        setParams={setParams}
        onChangeCheckbox={onChangeCheckbox}
        onChangeRadio={onChangeRadio}
        onChangeInput={onChangeInput}
        jobConfig={jobConfig}
        cities={cities}
        showDevice="pc-only"
        fetchData={fetchData}
        setValueCompanies={setValueInputCompanies}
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
          onClose={onCloseFilter}
          type={PopupType.mobileFull}
          headerConfig={{ title: 'Lọc doanh nghiệp' }}
          body={
            <BusinessFilterMobileWrapper>
              <BusinessFilterCommon
                params={displayParams}
                setParams={setDisplayParams}
                onChangeCheckbox={onChangeCheckbox}
                onChangeRadio={onChangeRadio}
                onChangeInput={onChangeInput}
                jobConfig={jobConfig}
                cities={cities}
                showDevice="mobile-only"
                fetchData={fetchData}
                setValueCompanies={setValueInputCompanies}
              />
            </BusinessFilterMobileWrapper>
          }
          footer={
            <FooterWrapper>
              <Button
                variant={ButtonVariant.outline}
                onClick={onResetValueMobile}
                disabled={disabledDisplay}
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
                Áp dụng {countDisplay > 0 && `(${Math.floor(countDisplay)})`}
              </Button>
            </FooterWrapper>
          }
        />
      )}
    </BusinessFilterWrapper>
  );
};

export default BusinessFilter;
