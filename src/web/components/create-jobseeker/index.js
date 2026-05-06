import { useEffect, useRef, useState } from 'react';
import { createJobseekerConfig } from './data';
import {
  Content,
  DividerUpload,
  ProcessBarWrapper,
  RequiredTip,
  SeoWrapper,
  StepButtonWrapper,
  StepContainer,
  StepContent,
  StepContentWrapper,
  StepUploadButtonWrapper,
  StepWrapper,
  SuccessWrapper
} from './style';
import { LocationModal } from '../common/recruit';
import { Constant, Resources } from '@/resources';
import { ModalOptionRecruit } from '../job-apply/sub-modal/option-recruit';
import { Button } from '../common/form';
import {
  AddEmailModal,
  AddPhoneModal
} from '../job-apply/sub-modal/validate-candidate';
import { useAppContext } from '@/context';
import { useForm } from 'react-hook-form';
import { jobseekerServices } from '@/services';
import { useCountdown } from '@/hooks/use-countdown';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { storage } from '@/browser/storage';
import { ConfirmEditInfoModal } from './modal/confirm-edit-info';
import { CloseIcon, ModalHeader } from '../job-apply/style';
import { BackIcon } from '../common/popup/style';
import styled from 'styled-components';
import { InputRender } from '../common/recruit/input-render';
import { UploadAvatar } from './upload-avatar';
import SEO from '../common/seo';
import { gaCVEvent } from '@/utils/ga-cv';
import { useCommon, UseCommonType } from '@/hooks/use-common';

const codeRedirect = {
  mbn_listing: 'mbn_listing',
  vln_listing: 'vln_listing',
  jobseeker: 'jobseeker'
};

const UploadStep = ({ watch, setValue, input, onNext, control }) => {
  const uploadInput = input.items[0];
  const avatar = watch(uploadInput.name, '');

  const ref = useRef();
  const dropzoneRef = useRef();
  const [modalCropAvatar, setModalCropAvatar] = useState(false);

  const onIgnore = () => {
    setValue(uploadInput.name, '');
    onNext();
  };

  const handleModalUpload = () => {
    setModalCropAvatar(!modalCropAvatar);
  };

  const handleOpenParent = () => {
    dropzoneRef?.current?.openUpload();
  };

  return (
    <>
      <Content>
        <h3 className="label">{input.label}</h3>
        <p className="tip-upload">{input.tip}</p>

        <UploadAvatar
          setValue={setValue}
          name={uploadInput.name}
          ref={ref}
          control={control}
          modalCropAvatar={modalCropAvatar}
          handleModalUpload={handleModalUpload}
          dropzoneRef={dropzoneRef}
        />
      </Content>

      <DividerUpload />

      <StepUploadButtonWrapper>
        {avatar ? (
          <Button type="button" onClick={onNext} variant={'solidBlue'}>
            Tiếp tục
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleOpenParent}
            variant={'solidBlue'}
          >
            Thêm ảnh đại diện
          </Button>
        )}

        <Button type="button" onClick={onIgnore} variant={'ghost'}>
          Bỏ qua, tôi sẽ làm sau
        </Button>
      </StepUploadButtonWrapper>
    </>
  );
};

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const formId = 'create-jobseeker';
const STEP = {
  INFORMATION: 0,
  JOB: 1,
  EXPERIENCE: 2,
  IMAGE: 3,
  CONTACT: 4
};
const STEP_COUNT = Object.keys(STEP).length;

const CreateJobseekerStep = ({ jobConfig = {}, citiesConfig, seo }) => {
  const router = useRouter();
  const jobseekerDataStore = storage.getCache(
    Constant.storageKey.jobseeker_data
  );

  const {
    state: {
      user: { self, jobseeker, authorized },
      common: {
        isMobile,
        commonData: { categories }
      }
    },
    dispatch
  } = useAppContext();

  useCommon(UseCommonType.Categories);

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
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const [step, setStep] = useState(0);
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);
  // Thông tin field bị ẩn, option bị ẩn. { key: [id array] }.
  const [hiddenFields, setHiddenFields] = useState({});
  const [addSuccess, setAddSuccess] = useState(false);
  const { counter, resetCounter } = useCountdown(3);
  const [openConfirmEditInfo, setOpenConfirmEditInfo] = useState(false);
  const [activeNoExperience, setActiveNoExperience] = useState({});
  const [openLocation, setOpenLocation] = useState(false);

  const has_experience = watch('has_experience');
  const experience = watch('experience');

  useEffect(() => {
    router.events.on('routeChangeStart', onRouterChange);
    return () => {
      router.events.off('routeChangeStart', onRouterChange);
    };
  }, [jobseekerDataStore]);

  // Rời page xóa thông formn từ Danh sách ứng viên
  const onRouterChange = () => {
    if (jobseekerDataStore?.record && authorized) {
      storage.removeCache(Constant.storageKey.jobseeker_data);
    }
  };

  useEffect(() => {
    // Link từ Quản lý ứng viên với - is_listing_candidate: true
    if (jobseekerDataStore?.record && router.isReady) {
      const { full_name, phone, email, job_types, is_home } =
        jobseekerDataStore?.record;
      if (is_home) {
        setValue('job_types', job_types);
        setValue('full_name', full_name);
      } else {
        setValue('full_name', full_name);
        setValue('phone', phone);
        setValue('email', email);
      }
    }
  }, []);

  useEffect(() => {
    if (has_experience?.toString() === 'true') {
      setHiddenFields({
        ...hiddenFields,
        experience: [Constant.syscodes.noExperienceId]
      });
    } else if (has_experience?.toString() === 'false') {
      const experiences = jobConfig.experience;
      setHiddenFields({
        ...hiddenFields,
        experience: experiences
          .filter(e => e.id !== Constant.syscodes.noExperienceId)
          .map(e => e.id)
      });
    } else {
      setHiddenFields({ ...hiddenFields, experience: [] });
    }
  }, [has_experience, jobConfig]);

  useEffect(() => {
    if (experience) {
      if (experience === Constant.syscodes.noExperienceId) {
        setValue('has_experience', false);
      } else {
        setValue('has_experience', true);
      }
    }
  }, [experience]);

  useEffect(() => {
    if (has_experience?.toString() === 'false') {
      setActiveNoExperience({
        experience: Constant.syscodes.noExperienceId
      });
    } else {
      setActiveNoExperience({
        experience: ''
      });
    }
  }, [has_experience]);

  useEffect(() => {
    if (jobseeker) {
      setOpenConfirmEditInfo(true);
    }
  }, [jobseeker]);

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const onOpenLocation = item => {
    setItemActive(item);
    setOpenLocation(true);
  };

  const openValidate = item => {
    setItemActive(item);
    if (item.name === 'phone') {
      setOpenAddPhone(true);
    } else if (item.name === 'email') {
      setOpenAddEmail(true);
    }
  };

  const onSubmit = async values => {
    const data = {
      ...values,
      locations: [...values.cities, ...values.districts]
    };
    delete data?.cities;
    delete data?.districts;
    const isAdd = !!jobseeker;
    let resp = null;
    if (isAdd) {
      const body = { ...jobseeker, ...data };
      resp = await jobseekerServices.edit(body);
    } else {
      resp = await jobseekerServices.add(data);
    }

    if (resp.success) {
      gaCVEvent('create_profile_success', self, data, jobConfig, categories);

      setAddSuccess(true);
      resetCounter(3);

      if (isAdd) {
        toast.success('Cập nhật hồ hơ thành công');
      }
    } else {
      toast.error(resp.error.message);
    }
  };

  const onNext = () => {
    if (step < createJobseekerConfig.length - 1) {
      setStep(step + 1);
    }
  };

  const onBack = () => {
    if (step > STEP.INFORMATION) {
      setStep(step - 1);
    }
  };

  const onValidateAndNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      onNext();
    }
  };

  const onSetDataAddPassword = data => {
    storage.setCache(Constant.storageKey.data_reset_password, data);
  };

  const onApplyNewInfo = () => {
    setOpenConfirmEditInfo(false);
  };

  const onKeepOldInfo = () => {
    redirectJobseeker();
  };

  const redirectJobseeker = () => {
    const { code = '' } = router.query;
    switch (code) {
      case codeRedirect.mbn_listing:
        window.location.replace(Resources.mbnPages.listingJob);
        break;

      case codeRedirect.vln_listing:
        window.location.replace(Resources.pages.listing);
        break;

      case codeRedirect.jobseeker:
        window.location.replace(Resources.pages.jobseeker);
        break;

      default:
        window.location.replace(Resources.pages.jobseeker);
        break;
    }
  };

  if (addSuccess && counter === 0) {
    redirectJobseeker();
  }

  if (addSuccess) {
    return (
      <StepWrapper>
        <StepContentWrapper>
          <SuccessWrapper>
            <h3 className="toast">Thành công</h3>
            <p className="desc">
              Chúc mừng bạn đã tạo hồ sơ thành công, Chúng tôi đang tìm kiếm các
              công việc phù hợp với bạn
            </p>

            <div className="count-down">
              Đang đến trang quản lý hồ sơ trong{' '}
              <span className="time">{counter}s</span>
            </div>

            <div className="flex items-center justify-center img">
              <img
                alt="success"
                src="/images/create-jobseeker-success.png"
                width={240}
                height={240}
              />
            </div>
          </SuccessWrapper>
        </StepContentWrapper>
      </StepWrapper>
    );
  }

  const stepConfig = createJobseekerConfig[step];

  const showNext =
    step < createJobseekerConfig.length - 1 && stepConfig.showNextButton;
  const showSubmit = step === createJobseekerConfig.length - 1;

  const isUpload = stepConfig.type === 'upload';

  const renderProcess = () => {
    const result = [];

    for (let i = 0; i < STEP_COUNT; i++) {
      const className = 'step-item' + (i <= step ? ' active' : '');
      result.push(<span key={i} className={className} />);
    }

    return result;
  };

  const onClickBack = () => {
    if (history.length === 1) {
      router.push('/');
    } else {
      router.back();
    }
  };

  return (
    <StepContainer>
      <StepWrapper>
        <StepContentWrapper>
          <ModalHeader>
            {step > STEP.INFORMATION && <BackIcon onClick={onBack} />}
            <h6>Tạo hồ sơ</h6>
            <CloseIcon onClick={onClickBack} />
          </ModalHeader>

          <StepContent>
            <ProcessBarWrapper>
              <div className="step-name">
                <span>Bước {step + 1}</span>
              </div>

              <div className="steps">{renderProcess()}</div>
            </ProcessBarWrapper>

            {stepConfig.tip && <p className="step-tip">{stepConfig.tip}</p>}

            <form
              onSubmit={handleSubmit(onSubmit)}
              autoComplete="off"
              id={formId}
            >
              {isUpload ? (
                <UploadStep
                  watch={watch}
                  setValue={setValue}
                  input={stepConfig.input}
                  onNext={onNext}
                  control={control}
                />
              ) : (
                <Content>
                  <h3 className="label">{stepConfig.input.label}</h3>
                  {stepConfig.input.tip && (
                    <p className="tip">{stepConfig.input.tip}</p>
                  )}

                  <Stack>
                    {stepConfig.input.items.map(item => (
                      <InputRender
                        key={item.id}
                        item={item}
                        errors={errors}
                        setValue={setValue}
                        getValues={getValues}
                        clearErrors={clearErrors}
                        register={register}
                        openOptions={openOptions}
                        control={control}
                        setError={setError}
                        jobConfig={jobConfig}
                        openValidate={openValidate}
                        hiddenFields={hiddenFields}
                        activeNoExperience={activeNoExperience}
                        citiesConfig={citiesConfig}
                        onOpenLocation={onOpenLocation}
                        watch={watch}
                      />
                    ))}
                  </Stack>
                </Content>
              )}
            </form>

            {stepConfig.showRequiredTip && (
              <RequiredTip>
                <span className="mark">*</span>
                <span className="title">Thông tin bắt buộc</span>
              </RequiredTip>
            )}
          </StepContent>

          {!isUpload && (
            <StepButtonWrapper>
              {showNext && (
                <Button onClick={onValidateAndNext} variant={'solidBlue'}>
                  Tiếp tục
                </Button>
              )}

              {showSubmit && (
                <Button type="submit" variant={'solidBlue'} form={formId}>
                  Tạo hồ sơ
                </Button>
              )}
            </StepButtonWrapper>
          )}

          {isMobile && (
            <SeoWrapper isUploadStep={isUpload}>
              <SEO data={seo} />
            </SeoWrapper>
          )}
        </StepContentWrapper>

        {activeOption && (
          <ModalOptionRecruit
            active={activeOption}
            setActive={setActiveOption}
            jobConfig={jobConfig}
            setValue={setValue}
            getValues={getValues}
            clearErrors={clearErrors}
            itemActive={itemActive}
            maxOption={itemActive.maxOptions}
          />
        )}

        {openLocation && (
          <LocationModal
            citiesConfig={citiesConfig}
            setOpenCity={setOpenLocation}
            item={itemActive}
            control={control}
            setValue={setValue}
            getValues={getValues}
            onClose={() => setOpenLocation(false)}
            isActive={openLocation}
          />
        )}

        {openAddPhone && (
          <AddPhoneModal
            active={openAddPhone}
            setActive={setOpenAddPhone}
            jobConfig={jobConfig}
            item={itemActive}
            setValueForm={setValue}
            clearErrorsForm={clearErrors}
            setDataAddPassword={onSetDataAddPassword}
            self={self}
            dispatch={dispatch}
            successToast="Thêm số điện thoại thành công"
          />
        )}

        {openAddEmail && (
          <AddEmailModal
            active={openAddEmail}
            setActive={setOpenAddEmail}
            jobConfig={jobConfig}
            item={itemActive}
            setValueForm={setValue}
            clearErrorsForm={clearErrors}
            valueForm={getValues('email')}
          />
        )}

        {openConfirmEditInfo && (
          <ConfirmEditInfoModal
            jobseeker={jobseeker}
            onClose={() => setOpenConfirmEditInfo(false)}
            onApplyNewInfo={onApplyNewInfo}
            onKeepOldInfo={onKeepOldInfo}
          />
        )}
      </StepWrapper>

      {!isMobile && <SEO data={seo} />}
    </StepContainer>
  );
};

export default CreateJobseekerStep;
