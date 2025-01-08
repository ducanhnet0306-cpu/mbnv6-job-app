import React, { useCallback, useEffect, useState } from 'react';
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
  UnLinkBusiness,
  WrapperCloseButton,
  WrapperTaxInput
} from './styled';
import { Controller } from 'react-hook-form';
import { Constant, Resources } from '@/resources';
import { orgServices } from '@/services';
import { initialValues } from '../../create';
import { storage } from '@/browser/storage';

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
    disableSelected,
    isOrgByTaxCode,
    setIsOrgByTaxCode,
    isEditOrgExist,
    reset,
    setIsUnlinkOrg,
    isFirstStoreTaxCode,
    setIsFirstStoreTaxCode,
    setImageSrc
  } = props;
  const showPlaceholder = value => value !== '' || focused;
  const storageOrg =
    storage.getCache(Constant.storageKey.manage_business) || {};

  const storageOrgValues = Object.hasOwn(
    storageOrg,
    Constant.storageKey.manage_business
  );

  const isSaveStore = !isEdit && storageOrgValues;
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    // Kiểm tra TTDN  đã có trong Org list chưa từ store - flow tạo
    if (isSaveStore && isFirstStoreTaxCode) {
      const value = storageOrg.manage_business[`${item.name}`];
      if (value) {
        setIsOrgByTaxCode(true);
        getInfoOrganization(value);
      }
    }
  }, []);

  const onChange = e => {
    const value = e.target.value;
    clearErrors(item.name);
    setValue(item.name, value);
    trigger(item.name);
    setOrgData({});
    setIsOrgByTaxCode(false);

    // Mã số thuế thay đổi thì reset thông tin liên quan đến DN
    if (isOrgByTaxCode) {
      setImageSrc('');
      reset({ ...initialValues, [`${item.name}`]: value });
    }
  };

  const getRules = () => {
    const validation = { required: `Vui lòng nhập ${item.message}` };
    return validation;
  };

  useEffect(() => {
    if (watch(item.name) === '') {
      setOrgData({});
    }
  }, [watch(item.name)]);

  const onBlurInput = e => {
    if (Object.entries(orgData).length <= 0) {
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
    }
  };

  /**
   * Lấy thông tin doanh nghiệp
   */
  const getInfoOrganization = async value => {
    const resp = await orgServices.getOrganizationByCode({ tax_code: value });
    if (resp.success) {
      setOrgData(resp.data);
      if (isFirstStoreTaxCode) {
        clearErrors(item.name);
        setIsFirstStoreTaxCode(false);
        return;
      }
      setError(item.name, { type: 'custom', message: textWarning });
    } else {
      setOrgData({});
      clearErrors(item.name);
    }
  };

  const getDisabled = value => {
    let disabled = false;
    if (item.disabledWhenHasValue && value) {
      disabled = true;
    }
    return disabled;
  };

  const onClose = () => {
    if (!getDisabled(item.name)) {
      setValue(item.name, '');
      setOrgData({});
      clearErrors(item.name);
      if (isOrgByTaxCode) {
        // Mã số thuế thay đổi thì reset thông tin liên quan đến DN
        reset({ ...initialValues, [`${item.name}`]: '' });
        setImageSrc('');
      }
    }
  };

  const handleUnLinkBusiness = () => {
    setIsUnlinkOrg(true);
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
                disabled={getDisabled(field.value)}
              />

              {item?.icon_close &&
                watch(item.name) != '' &&
                !getDisabled(field.value) && (
                  <WrapperCloseButton aria-disabled={getDisabled(field.value)}>
                    <div
                      className="button-close"
                      onClick={onClose}
                      aria-disabled={getDisabled(field.value)}
                    >
                      <img
                        src="/icons/24/x-button.svg"
                        alt="close"
                        width={24}
                        height={24}
                      />
                    </div>
                  </WrapperCloseButton>
                )}
            </StyledInput>

            {isEditOrgExist && (
              <UnLinkBusiness>
                {`*Mã số thuế không thể thay đổi. Bạn có thể `}
                <span onClick={handleUnLinkBusiness}>
                  huỷ liên kết doanh nghiệp
                </span>
                {` và tạo lại thông tin mới.`}
              </UnLinkBusiness>
            )}

            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}
          </InputWrapper>
        )}
      />

      {Object.entries(orgData).length > 0 &&
        watch(item.name) != '' &&
        !isOrgByTaxCode && (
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
