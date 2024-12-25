import React, { useEffect, useState } from 'react';
import {
  ContentOrg,
  ContentOrgTop,
  ErrorSpan,
  IndustryContent,
  Info,
  Input,
  InputPlaceholder,
  InputWrapper,
  StyledInput,
  WrapperTaxInput
} from './styled';
import { commonValidations } from '@/utils/validation';
import { Controller } from 'react-hook-form';
import { Resources } from '@/resources';
import { orgServices } from '@/services';

const textWarning =
  'Doanh nghiệp bạn tạo đang có sẵn. Vui lòng chọn doanh nghiệp để tiếp tục';

const TaxCodeInput = props => {
  const {
    item,
    orgData,
    setOrgData,
    clearErrors,
    trigger,
    watch,
    control,
    errors,
    setValue,
    setError,
    jobConfig,
    handleSelectOrganization,
    isEdit,
    data,
    disableSelected
  } = props;
  const showPlaceholder = value => value !== '' || focused;

  const [focused, setFocused] = useState(false);
  const [taxCodeValue, setTaxCodeValue] = useState('');

  const onChange = e => {
    clearErrors(item.name);
    setValue(item.name, e.target.value);
    trigger(item.name);
  };

  const getRules = () => commonValidations(item);

  useEffect(() => {
    if (watch(item.name) === '') {
      setOrgData({});
      setTaxCodeValue('');
    }
  }, [watch(item.name)]);

  const onBlurInput = e => {
    setFocused(false);
    if (e.target.value === '') return;
    if (isEdit) {
      const { tax_code } = data.org;
      if (e.target.value === tax_code) {
        setOrgData({});
        return;
      }
    }
    getInfoOrganization(e.target.value);
  };

  /**
   * Lấy thông tin doanh nghiệp
   */
  const getInfoOrganization = async value => {
    if (value === taxCodeValue) return;
    setTaxCodeValue(value);
    const resp = await orgServices.getOrganizationByCode({ tax_code: value });
    if (resp.success) {
      setOrgData(resp.data);
      setError(item.name, { type: 'custom', message: textWarning });
    } else {
      setOrgData({});
      clearErrors(item.name);
    }
  };

  const BoxIndustryContent = () => {
    const { industry_ids } = orgData;
    const options = jobConfig?.['org_industries'] || [];
    const industryList = industry_ids.map(option => {
      const itemOption = options.find(op => op.id === option);
      return { ...itemOption };
    });
    return (
      <IndustryContent>
        {industryList.map(indus => (
          <div className="item" key={indus.id}>
            {indus.name}
          </div>
        ))}
      </IndustryContent>
    );
  };

  return (
    <WrapperTaxInput>
      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={getRules()}
        render={({ field }) => (
          <InputWrapper width={item?.custom_width ?? ''}>
            <StyledInput
              focused={focused}
              aria-invalid={!!errors[item.name]}
              id={item.name}
            >
              <InputPlaceholder
                isShow={showPlaceholder(field.value)}
                focused={focused}
              >
                {showPlaceholder(field.value)
                  ? item.placeholder || item.label
                  : item.label}
                {item.is_required && <span>*</span>}
              </InputPlaceholder>
              <Input
                {...field}
                onBlur={e => onBlurInput(e)}
                onFocus={() => setFocused(true)}
                maxLength={item.max_length}
                name={item.name}
                onChange={e => onChange(e)}
              />
            </StyledInput>

            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}
          </InputWrapper>
        )}
      />

      {Object.entries(orgData).length > 0 && watch(item.name) != '' && (
        <ContentOrg>
          <ContentOrgTop disable={disableSelected}>
            <div className="left-content">
              <img
                alt=""
                src={
                  orgData?.logo
                    ? orgData?.logo
                    : `${Resources.images.staticUrl}/images/post/default-logo-business.png`
                }
                alt="logo"
              />
              <Info>
                <div className="label">{orgData.name}</div>
                <div className="description">
                  Mã số thuế: {orgData.tax_code}
                </div>
                <div className="description sub">{orgData.address}</div>
              </Info>
            </div>

            <span
              className="right-button"
              onClick={() =>
                !disableSelected && handleSelectOrganization(orgData)
              }
            >
              Chọn
            </span>
          </ContentOrgTop>

          {BoxIndustryContent()}
        </ContentOrg>
      )}
    </WrapperTaxInput>
  );
};

export default TaxCodeInput;
