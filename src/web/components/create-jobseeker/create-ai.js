import { useEffect, useRef, useState } from 'react';
import {
  Content,
  DividerUpload,
  LoadingContent,
  ProcessBarWrapper,
  SeoWrapper,
  StepButtonWrapper,
  StepContainer,
  StepContent,
  StepContentWrapper,
  StepUploadButtonWrapper,
  StepWrapper,
  SuccessWrapper,
  TooltipApply,
  WrapperDescription,
  WrapperTooltip
} from './style';
import { LocationModal } from '../common/recruit';
import { Constant, Resources } from '@/resources';
import { ModalOptionRecruit } from '../job-apply/sub-modal/option-recruit';
import { Button, ButtonVariant } from '../common/form';

import { useAppContext } from '@/context';
import { useForm } from 'react-hook-form';
import {
  aIServices,
  jobseekerServices,
  otpServices,
  userServices
} from '@/services';
import { useCountdown } from '@/hooks/use-countdown';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { storage } from '@/browser/storage';

import { CloseIcon, ModalHeader } from '../job-apply/style';
import { BackIcon } from '../common/popup/style';
import styled from 'styled-components';
import { UploadAvatar } from './upload-avatar';
import SEO from '../common/seo';
import { InputRender } from '../common/recruit-ai/input-render';
import { createJobseekerConfig } from './ai-data';
import { DescriptionAI } from '../job-apply/info-apply/description-ai';
import LoadingApplyAI from '../job-apply/loading';

import ExperienceAI from './step-ai';
import { VerifiedOTPModal } from '../job-apply/sub-modal/verified-otp';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import ModalDetailAI from '../job-apply/info-apply/modal-detail';
import { ModalConfirmInfo } from '../job-apply/sub-modal/modal-confirm-info';

const UploadStep = ({ watch, setValue, input, onNext, control }) => {
  const uploadInput = input.items[0];
  const avatar = watch(uploadInput.name, '');

  const ref = useRef();

  const [modalCropAvatar, setModalCropAvatar] = useState(false);

  const onIgnore = () => {
    setValue(uploadInput.name, '');
    onNext();
  };

  const handleModalUpload = () => {
    setModalCropAvatar(!modalCropAvatar);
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
        />
      </Content>

      <DividerUpload />

      <StepUploadButtonWrapper>
        {avatar ? (
          <Button onClick={onNext} variant={ButtonVariant.solidBlue}>
            Tiếp tục
          </Button>
        ) : (
          <Button onClick={handleModalUpload} variant={ButtonVariant.solidBlue}>
            Thêm ảnh đại diện
          </Button>
        )}

        <Button onClick={onIgnore} variant={ButtonVariant.ghost}>
          Bỏ qua, tôi sẽ làm sau
        </Button>
      </StepUploadButtonWrapper>
    </>
  );
};

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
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

const STEP_ACTION = {
  create_ai: 'create_ai',
  create_form: 'create_form'
};

const CreateJobseekerStepAI = ({ jobConfig, citiesConfig, seo }) => {
  const router = useRouter();
  const {
    state: {
      user: { self, jobseeker },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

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
  } = useForm({ mode: 'onBlur', defaultValues: { experience: 601 } });

  const [step, setStep] = useState(0);
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);

  // Thông tin field bị ẩn, option bị ẩn. { key: [id array] }.
  // const [hiddenFields, setHiddenFields] = useState({});
  const [addSuccess, setAddSuccess] = useState(false);
  const { counter, resetCounter } = useCountdown(3);

  const [openLocation, setOpenLocation] = useState(false);

  const [stepAction, setStepAction] = useState(STEP_ACTION.create_form);
  const [loadingAI, setLoadingAI] = useState(false);
  const [showInfoStepAI, setShowInfoStepAI] = useState(false);
  const [dataStepAI, setDataStepAI] = useState('');
  // check error Step AI - edit
  const [allowNext, setAllowNext] = useState(true);

  /**
   * Nếu chưa đăng nhập:
   * - Sđt tồn tại -> is_candidate = true.
   * - Sđt chưa tồn tại -> is_candidate = false -> đăng kí mới.
   */
  const [isCandidate, setIsCandidate] = useState(false);
  // for verify  OTP
  const [captcha, setCaptcha] = useState('');
  const [triggerCaptcha, setTriggerCaptcha] = useState(false);
  const [openOTP, setOpenOTP] = useState(false);
  const [disableButton, setDisableButton] = useState(false);

  const [statusCV, setStatusCV] = useState(Constant.status_cv.new);

  const [openDetail, setOpenDetail] = useState(false);
  const [dataModalDetail, setDataModalDetail] = useState({});
  const [verified, setVerified] = useState(false);
  // popup has jobseeker
  const [openExitInfo, setOpenExitInfo] = useState(false);

  const has_experience = watch('has_experience');

  useEffect(() => {
    const token = storage.getCache(Constant.storageKey.token);
    if (!token) {
      router.push(process.env.NEXT_PUBLIC_ROOT);
    }
  }, []);

  useEffect(() => {
    if (!!jobseeker) {
      setOpenExitInfo(true);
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

  const onSubmit = async values => {
    if (isAuthorized()) {
      let data = values;

      if (has_experience) {
        data = {
          ...data,
          skills: ''
        };
      } else {
        data = {
          ...data,
          experiences: []
        };
      }

      const isAdd = !!jobseeker;

      let resp = null;
      if (isAdd) {
        const body = { ...jobseeker, ...data };

        resp = await jobseekerServices.edit(body);
      } else {
        resp = await jobseekerServices.add(data);
      }

      if (resp.success) {
        dataLayer.push({
          event: 'create_profile_success'
        });

        setAddSuccess(true);
        resetCounter(3);

        if (isAdd) {
          toast.success('Cập nhật hồ hơ thành công');
        }
      } else {
        toast.error(resp.error.message);
      }
    }
  };

  const onNext = () => {
    if (allowNext) {
      if (step < createJobseekerConfig.length - 1) {
        setStep(step + 1);
        let stepAI = step === 1 ? true : false;
        if (!showInfoStepAI) {
          handleSetStepAction(stepAI);
        }
      }
    }
  };

  const onBack = () => {
    setStepAction(STEP_ACTION.create_form);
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

  const redirectJobseeker = () => {
    location.replace(Resources.pages.jobseeker);
  };

  if (addSuccess && counter === 0) {
    redirectJobseeker();
  }

  const handleSetStepAction = condition =>
    condition
      ? setStepAction(STEP_ACTION.create_ai)
      : setStepAction(STEP_ACTION.create_form);

  const isAuthorized = () => {
    if (!verified) {
      setError('phone', {
        type: 'custom',
        message: 'Bạn cần xác thực số điện thoại để tạo hồ sơ'
      });
    }
    return verified;
  };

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

            <div className="img">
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
      let className = 'step-item' + (i <= step ? ' active' : '');

      const item = () => {
        if (i === 2) {
          className = `${className} tooltip`;
        }
        return <span key={i} className={className} />;
      };
      result.push(item());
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

  const onApplyJobAI = async () => {
    const isValid = await trigger();
    if (isValid) {
      setLoadingAI(true);
      let values = getValues();
      let experience = getValues('experience');

      // get field experience value depend on field experiences
      if (values?.experiences?.length > 0 && has_experience) {
        const { experience_number } = setFieldExperience(
          getValues('experiences')
        );
        const experienceName = getExperienceValue(
          jobConfig['experience'],
          experience_number
        );

        experience = experienceName.id;
      }

      if (has_experience) {
        values = {
          ...values,
          experience,
          skills: ''
        };
      } else {
        values = {
          ...values,
          experiences: [],
          experience
        };
      }

      setValue('experience', experience);

      const res = await aIServices.getProfileSuggestions(values);

      setTimeout(() => {
        if (res.success) {
          const resData = res.data.cv;
          setShowInfoStepAI(true);
          setDataStepAI(resData);
          setStatusCV(Constant.status_cv.new);
          setStepAction(STEP_ACTION.create_form);
        } else {
          toast.error(res.error.message);
        }
        setLoadingAI(false);
      }, 3000);
    }
  };

  const setFieldExperience = list => {
    let experience_number = 0;
    let startDates = [];
    let endDates = [];
    list.map(i => {
      const { start_date, end_date } = i;
      startDates.push(start_date.getFullYear());
      endDates.push(end_date.getFullYear());
    });
    experience_number = Math.max(...endDates) - Math.min(...startDates);
    return { experience_number };
  };

  const getExperienceValue = (list, experience) => {
    if (experience <= 0) {
      return list[0];
    }
    if (experience >= 1 && experience <= 2) {
      return list[1];
    }
    if (experience > 2 && experience <= 3) {
      return list[2];
    }
    if (experience > 3 && experience <= 5) {
      return list[3];
    }
    if (experience > 5 && experience <= 10) {
      return list[4];
    }
    return list[5];
  };

  const reOnApplyJobAI = () => {
    setStep(STEP.EXPERIENCE);
    setStepAction(STEP_ACTION.create_ai);
    setShowInfoStepAI(false);
    setAllowNext(true);
    clearErrors();
  };

  const onCheckPhone = e => {
    e.preventDefault();
    const phone = getValues('phone');
    checkPhoneExist(phone);
  };

  const checkPhoneExist = async phone => {
    dataLayer.push({
      event: 'verified_phone_number'
    });
    setDisableButton(true);
    const resp = await userServices.checkPhoneExist({ phone });
    /**
     * Nếu chưa đăng nhập:
     * - Sđt tồn tại -> is_candidate = true.
     * - Sđt chưa tồn tại -> is_candidate = false -> đăng kí mới.
     */
    if (resp.success) {
      sendOtp(phone, resp.data);
      setIsCandidate(resp.data);
    }
    setDisableButton(false);
  };

  const sendOtp = async (phone, is_candidate) => {
    const resp = await otpServices.send({
      captcha,
      phone,
      is_register: true,
      is_candidate
    });
    if (resp.success) {
      setTriggerCaptcha(true);
      setOpenOTP(true);
      resetCounter(60);
    } else {
      toast.error(resp.error.message);
    }
    setDisableButton(false);
  };

  // Modal detail jobseeker
  const onOpenDetail = async () => {
    if (jobseeker) {
      setDataModalDetail(jobseeker);
      setStatusCV(Constant.status_cv.old_for_create);
      setOpenDetail(true);
    }
  };

  const onCloseDetail = () => {
    setStatusCV(Constant.status_cv.new);
    setOpenDetail(false);
  };

  const redirectToJobseeker = () => {
    router.push(Resources.pages.jobseeker);
  };

  const closeModalInfo = () => setOpenExitInfo(false);

  return (
    <StepContainer>
      <StepWrapper>
        <StepContentWrapper>
          <ModalHeader>
            {step > STEP.INFORMATION && <BackIcon onClick={onBack} />}
            <h6>Tạo hồ sơ</h6>
            <CloseIcon onClick={onClickBack} />
          </ModalHeader>

          {loadingAI && step === 2 ? (
            <LoadingContent>
              <LoadingApplyAI />
            </LoadingContent>
          ) : (
            <>
              <StepContent>
                <ProcessBarWrapper>
                  <div className="step-name">
                    <span>Bước {step + 1}</span>
                  </div>
                  <WrapperTooltip>
                    <TooltipApply>
                      <span>🌟 AI hỗ trợ</span>
                    </TooltipApply>
                  </WrapperTooltip>
                  <div className="steps">{renderProcess()}</div>
                </ProcessBarWrapper>

                {stepConfig.tip && <p className="step-tip">{stepConfig.tip}</p>}

                {showInfoStepAI && step === 2 ? (
                  <ExperienceAI
                    dataStepAI={dataStepAI}
                    hasExperience={has_experience}
                    item={stepConfig.input.items}
                    errors={errors}
                    setValue={setValue}
                    getValues={getValues}
                    clearErrors={clearErrors}
                    register={register}
                    control={control}
                    setError={setError}
                    jobConfig={jobConfig}
                    citiesConfig={citiesConfig}
                    watch={watch}
                    reOnApplyJobAI={reOnApplyJobAI}
                    setAllowNext={setAllowNext}
                    setDataStepAI={setDataStepAI}
                  />
                ) : (
                  <>
                    <WrapperDescription>
                      {stepConfig.input.description_ai && (
                        <DescriptionAI
                          description={stepConfig.input.description_ai}
                        />
                      )}
                    </WrapperDescription>

                    <form
                      onSubmit={data => {
                        setStatusCV(Constant.status_cv.new);
                        handleSubmit(onSubmit)(data);
                      }}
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
                            {stepConfig.input.items.map((item, index) => (
                              <InputRender
                                key={item.id || index}
                                index={index}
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
                                citiesConfig={citiesConfig}
                                onOpenLocation={onOpenLocation}
                                watch={watch}
                                onCheckPhone={onCheckPhone}
                                disableButton={disableButton}
                                onOpenDetail={onOpenDetail}
                                verified={verified}
                                setVerified={setVerified}
                                hasJobseeker={!!jobseeker}
                              />
                            ))}
                          </Stack>
                        </Content>
                      )}
                    </form>
                  </>
                )}
              </StepContent>
              {!isUpload && (
                <StepButtonWrapper>
                  {showNext && (
                    <>
                      {stepAction === STEP_ACTION.create_ai && step === 2 ? (
                        <Button
                          type="submit"
                          onClick={onApplyJobAI}
                          variant={ButtonVariant.solidGreen}
                        >
                          <img
                            alt=""
                            src="/icons/ai-apply-button.svg"
                            width={20}
                            height={20}
                          />
                          <span> AI soạn thảo</span>
                        </Button>
                      ) : (
                        <Button
                          onClick={onValidateAndNext}
                          variant={ButtonVariant.solidBlue}
                        >
                          Tiếp tục
                        </Button>
                      )}
                    </>
                  )}

                  {showSubmit && (
                    <Button
                      type="submit"
                      variant={ButtonVariant.solidBlue}
                      form={formId}
                    >
                      Tạo hồ sơ
                    </Button>
                  )}
                </StepButtonWrapper>
              )}
            </>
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

        {openOTP && (
          <VerifiedOTPModal
            active={openOTP}
            setActive={setOpenOTP}
            jobConfig={jobConfig}
            item={itemActive}
            setValueForm={setValue}
            clearErrorsForm={clearErrors}
            setDataAddPassword={onSetDataAddPassword}
            self={self}
            dispatch={dispatch}
            successToast="Thêm số điện thoại thành công"
            isCandidate={isCandidate}
            phone={getValues('phone')}
            counter={counter}
            resetCounter={resetCounter}
            setTriggerCaptcha={setTriggerCaptcha}
            captcha={captcha}
            setOpenOTP={setOpenOTP}
            setVerified={setVerified}
            setJobseekerStatus={setStatusCV}
          />
        )}

        {openDetail && (
          <ModalDetailAI
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
            onClose={onCloseDetail}
            values={dataModalDetail}
            statusCV={statusCV}
            setValue={setValue}
            getValues={getValues}
            errors={errors}
            control={control}
            onCreateExistJobseeker={() => {
              onCloseDetail();
              onSubmit(getValues());
            }}
          />
        )}

        {openExitInfo && (
          <ModalConfirmInfo
            openExitInfo={openExitInfo}
            onClose={closeModalInfo}
            onContinuousCreate={closeModalInfo}
            jobseeker={jobseeker}
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
            onRedirectToJobseeker={redirectToJobseeker}
            getValues={getValues}
          />
        )}

        <ReCaptcha
          onResolved={token => setCaptcha(token)}
          executeOnLoad
          triggerCaptcha={triggerCaptcha}
          setTriggerCaptcha={setTriggerCaptcha}
        />
      </StepWrapper>

      {!isMobile && <SEO data={seo} />}
    </StepContainer>
  );
};

export default CreateJobseekerStepAI;
