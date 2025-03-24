import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  ContainerPage,
  ContentListInput,
  Loading,
  ProcessBar,
  StepContent,
  Title,
  WrapperButton,
  WrapperContentMain
} from './style';
import { useForm } from 'react-hook-form';
import { Constant } from '@/resources';
import { MessageWrapper } from '@/components/job-apply/style';
import { toast } from 'react-toastify';
import { Button, ButtonVariant } from '@/components/common/form';
import { AddPhonVerifiedBusiness } from '../validate-phone';
import InputsBusiness from '../input';
import { InputSteps, StepsType } from '../input/data';
import { bodyOverflow } from '@/utils/common';
import { orgServices, recruiterServices, uploadService } from '@/services';
import OnboardView from '../onboard';
import ErrorContent from '../suggestion/error';
import { storage } from '@/browser/storage';
import { useRouter } from 'next/router';
import ConfirmPopup from './confirm-popup';
import { STEP_BUSINESS } from '..';

const MessageAddPhoneSuccess = () => {
  return (
    <MessageWrapper>
      <p>Xác thực số điện thoại thành công</p>
    </MessageWrapper>
  );
};

export let initialValues = {
  tax_code: '',
  address: '',
  industry_ids: '',
  org_size: '',
  site_url: '',
  about: '',
  name: '',
  logo: '',
  org_email: '',
  attachments: []
};

export const inputs = {
  // Mã số thuế
  tax_code: 'tax_code',

  // Lĩnh vực kinh doanh
  industry_ids: 'industry_ids',
  // Quy mô
  org_size: 'org_size',
  logo: 'logo',
  // Mô tả
  about: 'about',
  attachments: 'attachments',
  org_email: 'org_email',
  name: 'name',
  address: 'address'
};
const FormInfoBusiness = 'info_business';

/**
 * Danh sách input được thay đổi
 */
const fieldsNonDisable = [
  inputs.tax_code,
  inputs.org_email,
  inputs.attachments
];

const FieldsError = {
  attachment: 'attachment',
  org: 'org',
  org_email: 'org_email'
};

export const NoneLevel = 0;

/**
 * Danh sách input required - Step 1
 */
const fieldsRequired = [
  inputs.name,
  inputs.org_size,
  inputs.industry_ids,
  inputs.address
];

const InfoBusiness = ({
  topTitle,
  jobConfig,
  getInfoOrganization,
  openAddPhone,
  self,
  setOpenAddPhone,
  isEdit,

  data,
  dispatch,
  isOnboardScreen,
  setIsOnboardScreen,

  step,
  setStep,
  setStepWrapper,
  handleUnlinkOrg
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
    defaultValues:
      Object.entries(data)?.length > 0
        ? {
            ...data?.org,
            [inputs.org_email]: data?.[inputs.org_email]?.value || ''
          }
        : initialValues
  });
  const router = useRouter();

  const storageOrg =
    storage.getCache(Constant.storageKey.manage_business) || {};

  const storageOrgValues = Object.hasOwn(
    storageOrg,
    Constant.storageKey.manage_business
  );

  const isSaveStore = !isEdit && storageOrgValues;
  const logoData = useMemo(() => data?.org?.logo || '', [data]);

  // options input
  const [itemActive, setItemActive] = useState('');
  const [dataOptions, setDataOptions] = useState([]);
  const [orgData, setOrgData] = useState({});
  //   state loading form
  const [isLoadForm, setIsLoadForm] = useState(isSaveStore ? true : false);

  const [disableSubmit, setDisableSubmit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isConfirmPopup, setConfirmPopup] = useState(false);

  /**
   * TTDN từ Mã số thuế
   */
  const [isOrgByTaxCode, setIsOrgByTaxCode] = useState(false);
  //  Hủy liên kết
  const [isUnlinkOrg, setIsUnlinkOrg] = useState(false);
  const [files, setFiles] = useState([]);
  const [allowExit, setAllowExit] = useState(false);
  const [urlChange, setUrlChange] = useState('');
  // Có data ở local store và TTDN đã có trong org list
  const [isFirstStoreTaxCode, setIsFirstStoreTaxCode] = useState(
    isSaveStore ? true : false
  );
  // Logo
  const [imageSrc, setImageSrc] = useState(watch(inputs.logo) ?? '');
  // Xóa file case Chỉnh sửa
  const [deletedFiles, setDeletedFiles] = useState([]);

  useEffect(() => {
    const values = getValues();
    if (!isEdit && !isOnboardScreen && hadValue(values)) {
      const tid = setTimeout(() => {
        storage.setCache(Constant.storageKey.manage_business, {
          manage_business: values
        });
      }, 1000);
      return () => clearTimeout(tid);
    }
  }, [getValues(), isOnboardScreen, isEdit]);

  useEffect(() => {
    // Kểm tra local store
    if (isSaveStore) {
      const values = { ...storageOrg.manage_business };
      reset(values);
      const fileStore =
        values?.[`${inputs.attachments}`]?.length > 0
          ? values[`${inputs.attachments}`]
          : [];
      setFiles(fileStore);
      setImageSrc(values?.[inputs.logo] || '');

      setTimeout(() => {
        setIsLoadForm(false);
      }, 200);
    }
  }, []);

  useEffect(() => {
    setValue(inputs.attachments, files);
  }, [files]);

  useEffect(() => {
    if (allowExit && urlChange && !isConfirmPopup) {
      router.push(urlChange);
    }
  }, [allowExit, urlChange, isConfirmPopup]);

  /**
   * Chỉnh sửa thông tin doanh nghiệp đã có sẵn
   * Nếu has_unlink
   */
  const isEditOrgExist = useMemo(() => {
    return data?.has_unlink;
  }, [data]);

  useEffect(() => {
    bodyOverflow(openAddPhone);
    return () => bodyOverflow(false);
  }, [openAddPhone]);

  useEffect(() => {
    if (data?.[`${inputs.attachments}`]?.length > 0) {
      let list = data[`${inputs.attachments}`].map(item => ({
        ...item,
        status: Constant.upload.image.status.success
      }));

      setFiles(list);
    }
  }, []);

  useEffect(() => {
    router.events.on('routeChangeStart', onRouterChange);
    window.addEventListener('beforeunload', preventUserCloseTab);

    return () => {
      router.events.off('routeChangeStart', onRouterChange);
      window.removeEventListener('beforeunload', preventUserCloseTab);
    };
  }, [isSaveStore, allowExit, storageOrg, isEdit]);

  // Lưu data ở local store
  const onSaveStore = () => {
    const values = getValues();
    if (!isEdit && !isOnboardScreen && hadValue(values) && !storageOrgValues) {
      storage.setCache(Constant.storageKey.manage_business, {
        manage_business: values
      });
    }
  };

  // Xóa store
  const handleRemoveCache = () => {
    storage.removeCache(Constant.storageKey.manage_business);
  };

  // Kiểm tra nếu inputs có giá trị
  const hadValue = values =>
    Object.values(values).some(value => {
      if (value === null || value === undefined) return false;
      switch (typeof value) {
        case 'string':
          return value.trim() !== '';
        case 'number':
          return true;
        case 'object':
          return Array.isArray(value) && value.length > 0;
        default:
          return false;
      }
    });
  // Handle đến link khác
  const onRouterChange = url => {
    const values = getValues();
    const hadData =
      hadValue(values) ||
      Object.hasOwn(storageOrg, Constant.storageKey.manage_business);

    const deferentPathCurrent = router.asPath != url;

    if (
      !isConfirmPopup &&
      !allowExit &&
      hadData &&
      !isEdit &&
      deferentPathCurrent
    ) {
      router.events.on('routeChangeError', () => {});

      setAllowExit(true);
      setUrlChange(url);
      setConfirmPopup(true);

      throw 'cancelled route change';
    }
  };

  const preventUserCloseTab = event => {
    const values = getValues();
    const hadData =
      hadValue(values) ||
      Object.hasOwn(storageOrg, Constant.storageKey.manage_business);

    if (!isEdit && hadData) {
      handleRemoveCache();
      event.preventDefault();
      event.returnValue = '';
      return null;
    }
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
      list = jobConfig?.['org_sizes'] ?? [];
    }
    if (name == inputs.industry_ids) {
      list = jobConfig?.['org_industries'] ?? [];
    }
    setDataOptions(list);
  };

  const handleStepForm = useCallback(
    next => {
      // Tiếp tục
      if (next) {
        if (step == StepsType.INFO) {
          setStep(StepsType.VERIFY_FILE);
        }
        if (step == StepsType.VERIFY_FILE) {
          setStep(StepsType.VERIFY_EMAIL);
        }
      } else {
        if (step == StepsType.VERIFY_EMAIL) {
          setStep(StepsType.VERIFY_FILE);
        }
        if (step == StepsType.VERIFY_FILE) {
          setStep(StepsType.INFO);
        }
      }
      window.scrollTo(0, 0);
      setLoading(false);
    },

    [step]
  );

  const onSubmit = async data => {
    setLoading(true);

    if (step != StepsType.VERIFY_EMAIL) {
      handleStepForm(true);
      return;
    }

    const validMail = isEdit
      ? await checkEmailForEdit()
      : await checkEmail(inputs.org_email, data[inputs.org_email]);

    // Kiểm tra org_email
    if (!validMail) {
      setLoading(false);
      return;
    }

    if (
      isEdit &&
      Object.hasOwn(data, 'org_id') &&
      Object.entries(orgData).length <= 0
    ) {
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
    // Tạo mới DN đã có sẵn org_selected: true
    if (Object.entries(orgData).length > 0 && isOrgByTaxCode) {
      data = {
        ...data,
        org_selected: true,
        org_id: orgData.id
      };
    }
    // Case: Chỉnh sửa xóa file
    if (isEdit && deletedFiles.length > 0) {
      const deleteResults = await Promise.all(
        deletedFiles.map(file => handleDeleteMediaOrgs({ id: file.id }, false))
      );
      deleteResults.forEach(({ imageDeleted, messageDelete }) => {
        if (!imageDeleted && messageDelete) {
          toast.error(messageDelete);
          setLoading(false);
          return;
        }
      });
    }
    const resp = await recruiterServices.createOrganization(data);
    if (resp.success) {
      if (isSaveStore) {
        handleRemoveCache();
      }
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

  // Chọn DN đã có trong Org list
  const handleSelectOrganization = async data => {
    setIsOrgByTaxCode(true);

    let values = { ...data };
    values = {
      ...values,
      org_id: data.id,
      org_selected: true,
      attachments: [],
      org_email: ''
    };
    setFiles([]);
    setImageSrc(values?.logo || '');
    reset({ ...values });
  };

  // Lấy danh sách input theo bước (1,2,3)
  const inputData = useCallback(() => {
    return InputSteps[step];
  }, [step])();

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

  // Step sau màn hình onboard
  const handleNextStep = () => {
    if (!self?.phone) {
      setOpenAddPhone(true);
      return;
    }

    // loading form
    setTimeout(() => {
      setIsLoadForm(true);
      setIsOnboardScreen(false);
      setTimeout(() => {
        setIsLoadForm(false);
      }, 400);
    }, 400);
  };

  /**
   * Kiểm tra TTDN theo tax_code
   *
   */
  const isExistOrgByTaxCode = useCallback(() => {
    let disableFiled = false;
    if (Object.entries(orgData).length > 0) {
      disableFiled = true;
    } else {
      disableFiled = false;
    }
    return disableFiled;
  }, [orgData, isOrgByTaxCode]);

  // Hiển thị lỗi theo bước (1, 2, 3)
  const getFiledErrorByStep = useCallback(() => {
    switch (step) {
      case StepsType.INFO: {
        return FieldsError.org;
      }
      case StepsType.VERIFY_FILE: {
        return FieldsError.attachment;
      }
      case StepsType.VERIFY_EMAIL: {
        return FieldsError.org_email;
      }
      default: {
        return FieldsError.org;
      }
    }
  }, [step]);

  // Thoát page và lưu dữ liệu vào store
  const onConfirmPopupSaveStore = () => {
    onSaveStore();
    setConfirmPopup(false);
    setAllowExit(true);
  };

  // Thoát page và không lưu dữ liệu vào store
  const onConfirmExitPopupSaveStore = () => {
    handleRemoveCache();
    setConfirmPopup(false);
    router.push(urlChange);
    router.events.off('routeChangeError');
  };

  const ErrorView = useMemo(() => {
    const fieldError = getFiledErrorByStep();
    const error = data.audit_error?.error?.[`${fieldError}`] || {};
    if (Object.keys(error).length <= 0) return;

    return (
      <>
        {data?.audit_status == Constant.verify_status_ids.error && (
          <ErrorContent error={error} key={fieldError} />
        )}
      </>
    );
  });

  const checkEmail = async (filed, data) => {
    let valid = false;
    const resp = await recruiterServices.emailValid({
      email: data
    });

    if (resp.success && resp.data.code == 'success') {
      valid = true;
    } else {
      if (resp?.data?.message) {
        setError(filed, { type: 'custom', message: resp?.data?.message });
      }
    }
    return valid;
  };

  // Xác nhận hủy liên hết
  const onConfirmUnlinkOrg = async () => {
    setIsUnlinkOrg(false);
    handleUnlinkOrg(() => {
      reset({ ...initialValues });
      setFiles([]);
      setImageSrc('');
    });
  };

  // Đóng xác nhận hủy liên kết
  const onConfirmExitUnlinkOrg = () => {
    setIsUnlinkOrg(false);
  };

  const handleBackForm = () => {
    handleStepForm(false);
  };

  const checkEmailForEdit = async () => {
    const currentEmail = watch(inputs.org_email)?.toLowerCase();
    const orgEmailData = data?.[inputs.org_email]?.value?.toLowerCase() || '';
    if (orgEmailData && currentEmail !== orgEmailData) {
      const validMail = await checkEmail(inputs.org_email, currentEmail);
      // Kiểm tra org_email
      if (!validMail) {
        return false;
      }
    }
    return true;
  };
  /**
   * Chỉnh sửa TTDN đã tồn tại trong org list
   * Tài khoản DN chưa được xác minh ( có audit_status khác 3)
   */
  const isEditOrgFromList = useMemo(() => {
    // Trạng thái khác được duyệt
    const listAuditStatusNoneApprove = [
      Constant.verify_status_ids.error,
      Constant.verify_status_ids.verified,
      Constant.verify_status_ids.waiting_approved,
      Constant.verify_status_ids.waiting_verify
    ];
    return (
      isEdit &&
      data?.org?.is_from_list &&
      listAuditStatusNoneApprove.includes(data.audit_status) &&
      !data?.has_unlink &&
      data?.org?.[inputs.name] == getValues(inputs.name)
    );
  }, [data, isEdit, getValues(inputs.name)]);

  return (
    <>
      <ContainerPage isOnboard={isOnboardScreen}>
        <Title>{topTitle}</Title>
        {isOnboardScreen ? (
          <OnboardView handleNextStep={handleNextStep} />
        ) : (
          <>
            {isLoadForm ? (
              <Loading>
                <div className="block-spinner" />
              </Loading>
            ) : (
              <WrapperContentMain>
                <form
                  autoComplete="off"
                  id={FormInfoBusiness}
                  onSubmit={handleSubmit(onSubmit)}
                >
                  <>
                    <StepContent>
                      <h2>{`Bước ${inputData.id}: ${inputData.description}`}</h2>

                      <ProcessBar>
                        {Object.keys(InputSteps).map((_, index) => (
                          <span
                            key={index}
                            className={`process-item ${
                              index + 1 <= inputData.id ? 'active' : ''
                            }`}
                          ></span>
                        ))}
                      </ProcessBar>
                    </StepContent>

                    {ErrorView}

                    <ContentListInput>
                      {inputData.items.map(item => {
                        const disabledFiled = isExistOrgByTaxCode();

                        // Check disable filed nếu không có trong danh sách input được thay đổi khi chọn DN đã có sẵn - flow tạo
                        const allowModifyItem = fieldsNonDisable.includes(
                          item.name
                        );
                        if (!allowModifyItem) {
                          item = {
                            ...item,
                            disabledWhenHasValue: disabledFiled,
                            valueEmpty: disabledFiled,
                            disabled: disabledFiled
                          };
                        }

                        // Chỉnh sửa: DN đã duyệt thì disable tax_code
                        if (
                          item.name == inputs.tax_code &&
                          isEditOrgExist &&
                          isEdit
                        ) {
                          item = {
                            ...item,
                            disabledWhenHasValue: true,
                            disabled: true
                          };
                        }

                        // TTDN chọn từ org list thì không được chỉnh sửa TTDN
                        // input disable phải có giá trị
                        if (isEditOrgFromList && !allowModifyItem) {
                          item = {
                            ...item,
                            disabledWhenHasValue: true,
                            valueEmpty: true,
                            disabled: true
                          };
                        }

                        return (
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
                            handleSelectOrganization={handleSelectOrganization}
                            setDisableSubmit={setDisableSubmit}
                            isEdit={isEdit}
                            data={data}
                            handleDeleteMediaOrgs={handleDeleteMediaOrgs}
                            files={files}
                            setFiles={setFiles}
                            setLoading={setLoading}
                            isOrgByTaxCode={isOrgByTaxCode}
                            setIsOrgByTaxCode={setIsOrgByTaxCode}
                            isEditOrgExist={isEditOrgExist}
                            setIsUnlinkOrg={setIsUnlinkOrg}
                            isFirstStoreTaxCode={isFirstStoreTaxCode}
                            setIsFirstStoreTaxCode={setIsFirstStoreTaxCode}
                            imageSrc={imageSrc}
                            setImageSrc={setImageSrc}
                            deletedFiles={deletedFiles}
                            setDeletedFiles={setDeletedFiles}
                          />
                        );
                      })}
                    </ContentListInput>

                    <WrapperButton
                      isLeftButton={StepsType.INFO !== step ? true : false}
                    >
                      {StepsType.INFO !== step && (
                        <Button
                          variant={ButtonVariant.ghostBlueColor}
                          className="button-left"
                          onClick={handleBackForm}
                        >
                          <img
                            src="/icons/20/arrow-left-blue.svg"
                            width={20}
                            height={20}
                            alt="more"
                          />
                          Quay lại
                        </Button>
                      )}

                      <Button
                        variant={ButtonVariant.solidDarker}
                        type="submit"
                        form={FormInfoBusiness}
                        className={`button-right ${
                          step == StepsType.VERIFY_EMAIL && 'center'
                        }`}
                        disabled={
                          disableSubmit ||
                          (Object.entries(orgData).length > 0 &&
                            !isOrgByTaxCode)
                        }
                        spinner={loading}
                      >
                        {step == StepsType.VERIFY_EMAIL ? (
                          <>
                            <span>Hoàn tất</span>
                          </>
                        ) : (
                          <>
                            <span>Tiếp tục</span>
                            <img
                              src="/icons/20/arrow-right-white.svg"
                              width={20}
                              height={20}
                              alt="more"
                            />
                          </>
                        )}
                      </Button>
                    </WrapperButton>
                  </>
                </form>
              </WrapperContentMain>
            )}
          </>
        )}
      </ContainerPage>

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

      {/* Popup Xác nhận lưu thông tin */}
      {isConfirmPopup && (
        <ConfirmPopup
          onClose={() => {
            setAllowExit(false);
            setConfirmPopup(false);
          }}
          onConfirmExit={onConfirmExitPopupSaveStore}
          onConfirm={onConfirmPopupSaveStore}
          title="Lưu thông tin"
          titleConfirm="Lưu thông tin và thoát"
          titleUnConfirm="Bỏ qua"
        />
      )}

      {/* Popup Hủy liên kết Thông tin doanh nghiệp */}
      {isUnlinkOrg && (
        <ConfirmPopup
          onClose={() => setIsUnlinkOrg(false)}
          onConfirmExit={onConfirmExitUnlinkOrg}
          onConfirm={onConfirmUnlinkOrg}
          title="Xác nhận hủy"
          titleConfirm="Hủy liên kết"
          titleUnConfirm="Quay lại"
          popupUnlinkOrg={true}
        />
      )}
    </>
  );
};

export default InfoBusiness;
