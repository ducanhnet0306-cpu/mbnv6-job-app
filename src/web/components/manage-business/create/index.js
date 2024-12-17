import React, { useEffect, useState, useCallback } from 'react';
import {
  ContainerBusiness,
  ContentListInput,
  Loading,
  OptionOrg,
  OptionOrgLabel,
  Title,
  WrapperButton,
  WrapperContentMain,
  WrapperOrg,
  WrapperTitle
} from './style';
import { useForm } from 'react-hook-form';
import { Constant, Resources } from '@/resources';
import { MessageWrapper } from '@/components/job-apply/style';
import { toast } from 'react-toastify';
import { Button, ButtonVariant } from '@/components/common/form';
import { AddPhonVerifiedBusiness } from '../validate-phone';
import { TITLE_FORM_BUSINESS } from '..';
import InputsBusiness from '../input';
import { listInputBusiness } from '../input/data';
import { bodyOverflow } from '@/utils/common';
import { orgServices, uploadService } from '@/services';

const MessageAddPhoneSuccess = () => {
  return (
    <MessageWrapper>
      <p>Xác thực số điện thoại thành công</p>
    </MessageWrapper>
  );
};

let initialValues = {
  org_type: '',
  tax_code: '',
  address: '',
  industry_ids: '',
  org_size: '',
  site_url: '',
  about: '',
  name: '',
  logo: ''
};

const inputs = {
  // Loại hình
  org_type: 'org_type',
  // Lĩnh vực kinh doanh
  industry_ids: 'industry_ids',
  // Quy mô
  org_size: 'org_size',
  logo: 'logo'
};
const FormInfoBusiness = 'info_business';
const InfoBusiness = ({
  setTopTitle,
  topTitle,
  jobConfig,
  getInfoOrganization,
  openAddPhone,
  self,
  setOpenAddPhone,
  isEdit,
  setOrgType,
  orgType,
  data,
  dispatch
}) => {
  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    trigger,
    watch,
    setError,
    reset,
    formState: { errors }
  } = useForm({
    mode: 'onBlur',
    defaultValues: Object.entries(data)?.length > 0 ? data?.org : initialValues
  });
  // Vai trò
  const [orgOptions, setOrgOptions] = useState(Constant.organization_types);
  // options input
  const [itemActive, setItemActive] = useState('');
  const [dataOptions, setDataOptions] = useState([]);
  const [orgData, setOrgData] = useState({});
  //   state loading form
  const [isLoadForm, setIsLoadForm] = useState(false);
  //Chọn vai trò
  const [isOrgType, setIsOrgType] = useState(
    Object.entries(data).length > 0 ?? false
  );
  const [disableSubmit, setDisableSubmit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disableSelected, setDisableSelected] = useState(false);

  const logoData = data?.org?.logo || '';

  useEffect(() => {
    bodyOverflow(openAddPhone);
    return () => bodyOverflow(false);
  }, [openAddPhone]);

  useEffect(() => {
    if (isEdit && Object.entries(data.org)?.length > 0) {
      const ableEdit = checkChangeForEdit(watch(), data.org);
      setDisableSubmit(!ableEdit);
    }
  }, [watch(), isEdit, data]);

  const OnSelectOption = async id => {
    if (!self?.phone) {
      setOpenAddPhone(true);
      return;
    }
    if (orgType === id) return;

    setOrgType(id);
    setTopTitle(TITLE_FORM_BUSINESS.create);
    setValue(inputs.org_type, id);

    // loading form
    setTimeout(() => {
      setIsLoadForm(true);
      setTimeout(() => {
        setIsLoadForm(false);
        setIsOrgType(true);
      }, 300);
    }, 400);
  };

  const openOptions = item => {
    if (item.id === itemActive?.id) {
      setItemActive('');
      setDataOptions([]);
      return;
    }
    setItemActive(item);
    getDataOption(item.name);
  };

  /**
   *
   * @param {*} name input name - Lấy list option cho input
   *
   */
  const getDataOption = name => {
    let list = [];

    if (name == inputs.org_size) {
      list = jobConfig['org_sizes'] ?? [];
    }
    if (name == inputs.industry_ids) {
      list = jobConfig['org_industries'] ?? [];
    }
    setDataOptions(list);
  };

  const resetInput = () => {
    if (!isEdit) {
      reset();
    }
  };

  const onSubmit = async data => {
    setLoading(true);

    if (isEdit && Object.hasOwn(data, 'org_id')) {
      delete data.org_id;
    }

    if (isEdit && !!logoData && logoData.toString() !== watch(inputs.logo)) {
      const params = {
        url: logoData
      };

      const { imageDeleted, messageDelete } = await handleDeleteMediaOrgs(
        params,
        true
      );

      if (!imageDeleted) {
        messageDelete && toast.error(messageDelete);
        setLoading(false);
        return;
      }
    }

    const resp = await orgServices.createOrganization(data);
    if (resp.success) {
      if (isEdit) {
        toast.success(resp.data.message);
      }
      getInfoOrganization();
      window.scrollTo(0, 0);
    } else {
      toast.error(resp?.error?.message);
    }
    setLoading(false);
  };

  const handleSelectOrganization = async data => {
    data = {
      ...data,
      org_id: data.id,
      org_selected: true
    };
    setDisableSelected(true);
    const resp = await orgServices.createOrganization(data);
    if (resp.success) {
      if (isEdit) {
        toast.success(resp.data.message);
      }
      getInfoOrganization();
    } else {
      toast.success(resp?.error?.message);
    }
    setDisableSelected(false);
  };

  // Lấy danh sách input theo org_type
  const inputData = useCallback(() => {
    return listInputBusiness(watch(inputs.org_type));
  }, [watch(inputs.org_type)])();

  // Xóa file: Ảnh
  const handleDeleteMediaOrgs = async (data, body = false) => {
    let imageDeleted = false;
    let messageDelete = '';

    const resp = await uploadService.delateMediaOrgs(data, body);

    if (resp.success) {
      imageDeleted = true;
    } else {
      imageDeleted = false;
      messageDelete = resp?.error?.message;
    }
    return { imageDeleted, messageDelete };
  };

  const checkChangeForEdit = useCallback(
    (values, orgValues) => {
      const trimObjectOrArray = obj => {
        return Object.keys(obj).reduce((acc, key) => {
          acc[key] = typeof obj[key] === 'string' ? obj[key].trim() : obj[key];
          return acc;
        }, {});
      };
      // Convert mảng là số
      const convertToString = object => {
        let valueObject = {};

        Object.keys(object).map(item => {
          const value = object[`${item}`];
          if (
            Array.isArray(value) &&
            value.every(item => typeof item === 'number')
          ) {
            const valueSort = value.sort();
            valueObject = {
              ...object,
              [`${item}`]: valueSort.toString()
            };
          } else {
            valueObject = {
              ...object
            };
          }
        });
        return valueObject;
      };

      const trimmedValues = trimObjectOrArray(convertToString(values));
      const trimmedOrgValues = trimObjectOrArray(convertToString(orgValues));

      return JSON.stringify(trimmedValues) !== JSON.stringify(trimmedOrgValues);
    },
    [watch()]
  );

  return (
    <>
      <form
        autoComplete="off"
        id={FormInfoBusiness}
        onSubmit={handleSubmit(onSubmit)}
      >
        <ContainerBusiness>
          <WrapperTitle>
            <Title>{topTitle}</Title>
          </WrapperTitle>

          <WrapperContentMain>
            <>
              {isLoadForm ? (
                <Loading>
                  <div className="block-spinner" />
                </Loading>
              ) : (
                <>
                  {isOrgType ? (
                    <>
                      <ContentListInput>
                        {inputData.map(item => (
                          <InputsBusiness
                            key={item.id}
                            item={item}
                            errors={errors}
                            setValue={setValue}
                            getValues={getValues}
                            clearErrors={clearErrors}
                            register={register}
                            control={control}
                            watch={watch}
                            setError={setError}
                            trigger={trigger}
                            reset={reset}
                            openOptions={openOptions}
                            dataOptions={dataOptions}
                            itemActive={itemActive}
                            setItemActive={setItemActive}
                            jobConfig={jobConfig}
                            orgData={orgData}
                            setOrgData={setOrgData}
                            resetInput={resetInput}
                            handleSelectOrganization={handleSelectOrganization}
                            setDisableSubmit={setDisableSubmit}
                            isEdit={isEdit}
                            data={data}
                            disableSelected={disableSelected}
                            handleDeleteMediaOrgs={handleDeleteMediaOrgs}
                          />
                        ))}
                      </ContentListInput>

                      <WrapperButton>
                        <Button
                          variant={ButtonVariant.solidDarker}
                          type="submit"
                          form={FormInfoBusiness}
                          disabled={
                            disableSubmit || Object.entries(orgData).length > 0
                          }
                          spinner={loading}
                        >
                          {!loading && 'Cập nhật'}
                        </Button>
                      </WrapperButton>
                    </>
                  ) : (
                    <>
                      <h3>Chọn vai trò của bạn:</h3>

                      <WrapperOrg>
                        {orgOptions.map(item => {
                          return (
                            <OptionOrg
                              key={item.id}
                              onClick={() => OnSelectOption(item.id)}
                            >
                              <img
                                className="logo"
                                src={`${Resources.images.staticUrl}/images/post/${item.icon}.png`}
                                alt=""
                              />

                              <OptionOrgLabel>
                                <div className="icon">
                                  {orgType == item.id && (
                                    <span className="active"></span>
                                  )}
                                </div>
                                <div className="label">{item.label}</div>
                              </OptionOrgLabel>
                            </OptionOrg>
                          );
                        })}
                      </WrapperOrg>
                    </>
                  )}
                </>
              )}
            </>
          </WrapperContentMain>
        </ContainerBusiness>
      </form>

      {/* Xác thực số điện thoại */}
      {openAddPhone && (
        <AddPhonVerifiedBusiness
          active={openAddPhone}
          setActive={setOpenAddPhone}
          jobConfig={jobConfig}
          self={self}
          dispatch={dispatch}
          successToast={<MessageAddPhoneSuccess />}
        />
      )}
    </>
  );
};

export default InfoBusiness;
