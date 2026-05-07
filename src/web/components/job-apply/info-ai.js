import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Constant } from '@/resources';
import { ModalOptionRecruit } from './sub-modal/option-recruit';
import { ModalConfirmQuit } from './sub-modal/confirm-quit';
import { aIServices, jobServices, otpServices, userServices } from '@/services';
import { storage } from '@/browser/storage';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import Popup, { PopupType } from '../common/popup';
import { Button } from '../common/form';
import { InputRender } from '../common/recruit-ai/input-render';
import ModalDetailAI from './info-apply/modal-detail';
import { VerifiedOTPModal } from './sub-modal/verified-otp';
import ReCaptcha from '@/components/common/captcha/google-recaptcha';
import { useCountdown } from '@/hooks/use-countdown';
import { useAppContext } from '@/context';
import {
  BlockDetail,
  DescriptionInput,
  MessageWrapper,
  ModalInputWrapper,
  Stack,
  StepContent,
  StepItem,
  WrapperButton,
  WrapperItem
} from './style';
import { ContentAI } from './info-apply/content-ai';
import { stepApplyJobConfigAI } from './info-apply/data-ai';
import { LocationModal } from '../common/recruit-ai';
import { formatDate } from '@/utils/common';
import { useCommon, UseCommonType } from '@/hooks/use-common';
import { gaCVEvent } from '@/utils/ga-cv';

const MessageAddPhoneSuccess = () => {
  return (
    <MessageWrapper>
      <p>Xác thực số điện thoại thành công</p>
    </MessageWrapper>
  );
};

const ApplyFormId = 'apply-job';

const STEP = {
  AUTH: 1,
  INFO: 2
};

const FIELD_USE_AI = {
  experience: 'experience',
  education: 'education'
};

const JobApplyInfoAI = props => {
  const {
    onClose,
    successCallback,
    jobConfig,
    detail,
    setDataAddPassword,
    dispatch,
    filterConfig,
    pushApplySuccessGA,
    citiesConfig,
    setJobseekerStatus,
    jobseekerStatus,
    onApplyExistInfo,
    jobseeker
  } = props;

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openOTP, setOpenOTP] = useState(false);
  const [isQuit, setIsQuit] = useState(false);
  const [uid, setUID] = useState('');
  const [loading, setLoading] = useState(false);
  const [openDetail, setOpenDetail] = useState(false);
  const [dataModalDetail, setDataModalDetail] = useState({});

  const [isCandidate, setIsCandidate] = useState(false);
  const { counter, resetCounter } = useCountdown(0);
  const [disableButton, setDisableButton] = useState(false);

  const [dataAI, setDataAI] = useState('');
  const [verified, setVerified] = useState(false);
  const [step, setStep] = useState(STEP.AUTH);
  const [disabledItem, setDisabledItem] = useState({
    names: [],
    disable: false
  });
  const [openLocation, setOpenLocation] = useState(false);

  const {
    state: {
      user: { self },
      common: {
        commonData: { categories }
      }
    }
  } = useAppContext();
  useCommon(UseCommonType.Categories);

  const refCaptcha = useRef();

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    watch,
    formState: { errors },
    setError,
    trigger
  } = useForm({
    mode: 'onBlur',
    defaultValues: { job_types: detail.job_types }
  });

  const countStep = [];
  stepApplyJobConfigAI.map(item => countStep.push({ id: item.id }));
  const inputList = stepApplyJobConfigAI[step - 1].input;

  useEffect(() => {
    const uid = storage.getCache(Constant.storageKey.uid);
    if (uid) {
      setUID(uid);
    } else {
      getUid();
    }
  }, []);

  useEffect(() => {
    if (!!self?.phone) {
      setVerified(true);
    }
  }, []);

  const getUid = async () => {
    const resp = await userServices.getUID();
    if (resp.success) {
      setUID(resp.data);
      const uid = resp.data;
      storage.setCache(Constant.storageKey.uid, uid);
      setUID(uid);
    }
  };

  const onApplyJobAI = async data => {
    if (!isAuthorized()) return;
    if (step === STEP.AUTH) {
      setStep(STEP.INFO);
    } else {
      onApplyJobWithData(data);
    }
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
    handleDisableItem(item.name);
  };

  const onOpenDetail = async () => {
    if (jobseeker) {
      setDataModalDetail(jobseeker);
      setJobseekerStatus(Constant.status_cv.old);
      setOpenDetail(true);
    }
  };

  const onCloseDetail = () => {
    setOpenDetail(false);
    setJobseekerStatus(Constant.status_cv.new);
    setStep(STEP.INFO);
  };

  const isAuthorized = () => {
    if (!verified) {
      setError('phone', {
        type: 'custom',
        message: 'Bạn cần xác thực số điện thoại để tạo hồ sơ'
      });
    }
    return verified;
  };

  const onApplyJobWithData = async data => {
    const phone = self?.phone ?? getValues('phone');
    const email = getValues('email') ?? '';
    let applyParams = {
      ...data,
      classified_id: detail.id,
      recruiter_id: detail.user_id,
      user_id: self ? self.id : undefined,
      user_uid: self ? undefined : uid,
      phone,
      email
    };

    if (data?.cities) {
      applyParams = {
        ...applyParams,
        locations: [...data.cities, ...data.districts]
      };
    }
    delete applyParams?.cities;
    delete applyParams?.districts;
    const res = await jobServices.jobApply(applyParams);
    if (res.success) {
      pushApplySuccessGA('apply_success', applyParams, {
        post_action: 'apply',
        apply_date: formatDate(new Date(), 'yyyy-MM-dd')
      });
      gaCVEvent(
        'create_profile_success',
        self,
        applyParams,
        jobConfig,
        categories
      );
      toast.success(res.data.message);
      successCallback();
    } else {
      toast.error(res.error.message);
    }
  };

  const onCheckPhone = e => {
    e.preventDefault();
    const phone = getValues('phone');
    checkPhoneExist(phone);
  };

  const checkPhoneExist = async phone => {
    dataLayer.push({
      event: 'verified_phone_number',
      user_id: self?.id ?? null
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
    const captcha = await refCaptcha.current.execute();
    const resp = await otpServices.send({
      captcha,
      phone,
      is_register: true,
      is_candidate
    });
    if (resp.success) {
      setOpenOTP(true);
      resetCounter(60);
    } else {
      toast.error(resp.error.message);
    }
    setDisableButton(false);
  };

  const setStepCount = async id => {
    const shouldSetStep =
      step !== id &&
      (step !== STEP.AUTH || (isAuthorized() && (await isValidEmail())));
    if (shouldSetStep) {
      setStep(id);
    }
  };

  const isValidEmail = async () => {
    const isValid = await trigger('email', { shouldFocus: true });
    return isValid;
  };

  const applyDataAI = value => {
    setValue('skills', value);
  };

  const getInfoWithAI = async values => {
    const { job_types, experience, education } = values;
    if (isAuthorized() && !!experience && !!education) {
      setLoading(true);
      setDataAI('');

      const data = {
        job_types,
        experience,
        education
      };

      const res = await aIServices.getProfileSuggestions(data);
      scrollToBottom();

      setTimeout(() => {
        if (res.success) {
          let about = res.data.cv;
          setDataAI(about);
          setJobseekerStatus(Constant.status_cv.new);
        } else {
          toast.error(res.error.message);
        }
        setLoading(false);
      }, 3000);
    }
  };

  const handleDisableItem = name => {
    if (!FIELD_USE_AI[name]) return;
    const names = disabledItem?.names || [];
    if (!names?.includes(name)) {
      setDisabledItem({
        ...disabledItem,
        names: [...names, name]
      });
    }
  };

  const scrollToBottom = () => {
    const scrollElement = document.getElementById(ApplyFormId);
    if (scrollElement) {
      const modalContainerElement = scrollElement.parentElement;
      if (modalContainerElement) {
        modalContainerElement.scrollIntoView({
          behavior: 'instant',
          block: 'end'
        });
      }
    }
  };
  const onOpenLocation = item => {
    setItemActive(item);
    setOpenLocation(true);
  };

  return (
    <>
      <Popup
        open
        onClose={() => setIsQuit(true)}
        type={PopupType.mobileFull}
        closeWhenClickOutside={false}
        headerConfig={{ title: 'Tạo hồ sơ và ứng tuyển' }}
        zIndex={1000}
        body={
          <ModalInputWrapper>
            <form
              onSubmit={handleSubmit(onApplyJobAI)}
              autoComplete="off"
              id={ApplyFormId}
            >
              {inputList && (
                <BlockDetail>
                  <WrapperItem>
                    <StepContent>
                      {countStep.map((count, countInx) => (
                        <StepItem
                          key={countInx}
                          active={count.id === step ? 'active' : ''}
                          first={count.id === STEP.AUTH}
                          onClick={() => setStepCount(count.id)}
                        >
                          {countInx + 1}
                        </StepItem>
                      ))}
                    </StepContent>

                    {inputList?.description && (
                      <DescriptionInput>
                        {inputList?.description}
                      </DescriptionInput>
                    )}

                    {inputList.items.map((ele, index) => (
                      <div className="content-item" key={ele.id || index}>
                        <h3 className="label">
                          {ele.label}
                          {ele.is_required && <span> *</span>}
                        </h3>
                        <Stack>
                          {ele.items.map(item => (
                            <InputRender
                              key={item.id}
                              item={item}
                              errors={errors}
                              setValue={setValue}
                              getValues={getValues}
                              clearErrors={clearErrors}
                              register={register}
                              openOptions={openOptions}
                              jobConfig={jobConfig}
                              detail={detail}
                              control={control}
                              watch={watch}
                              onOpenDetail={onOpenDetail}
                              setError={setError}
                              onCheckPhone={onCheckPhone}
                              disableButton={disableButton}
                              verified={verified}
                              setVerified={setVerified}
                              trigger={trigger}
                              disabledItem={{
                                ...disabledItem,
                                disable: loading
                              }}
                              citiesConfig={citiesConfig}
                              onOpenLocation={onOpenLocation}
                              showRequired={item?.is_required || false}
                            />
                          ))}
                        </Stack>
                      </div>
                    ))}

                    {/* ai description */}
                    {STEP.INFO === step && (
                      <ContentAI
                        loading={loading}
                        contentAI={dataAI}
                        applyDataAI={applyDataAI}
                      />
                    )}
                  </WrapperItem>
                </BlockDetail>
              )}
            </form>
          </ModalInputWrapper>
        }
        footer={
          <WrapperButton>
            <Button
              type="submit"
              form={ApplyFormId}
              style={{ width: '480px' }}
              variant={step === STEP.AUTH ? 'solidBlue' : 'solidGreen'}
              disabled={loading}
            >
              <span>
                {step === STEP.AUTH
                  ? 'Tiếp tục'
                  : 'Tạo hồ sơ và ứng tuyển ngay'}
              </span>
            </Button>
          </WrapperButton>
        }
      />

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
          filterConfig={filterConfig}
          getInfoWithAI={() => getInfoWithAI(getValues())}
        />
      )}

      {isQuit && (
        <ModalConfirmQuit
          setActive={() => onClose(false)}
          setQuit={setIsQuit}
          active={isQuit}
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
          setDataAddPassword={setDataAddPassword}
          self={self}
          dispatch={dispatch}
          successToast={<MessageAddPhoneSuccess />}
          isCandidate={isCandidate}
          phone={getValues('phone')}
          counter={counter}
          resetCounter={resetCounter}
          setJobseekerStatus={setJobseekerStatus}
          setOpenOTP={setOpenOTP}
          setVerified={setVerified}
          hasOldCV={true}
        />
      )}

      {openDetail && (
        <ModalDetailAI
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
          onClose={onCloseDetail}
          values={dataModalDetail}
          detail={detail}
          statusCV={jobseekerStatus}
          setValue={setValue}
          getValues={getValues}
          errors={errors}
          control={control}
          onApplyExistInfo={() => {
            setOpenDetail(false), onApplyExistInfo(jobseeker);
          }}
          onApplyJobWithData={() => {
            setOpenDetail(false), onApplyJobWithData(getValues());
          }}
          dataAI={dataAI}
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

      <ReCaptcha ref={refCaptcha} />
    </>
  );
};

JobApplyInfoAI.propTypes = {
  /** callback đóng modal apply, `params (isOpenPasswordModal)`. */
  onClose: PropTypes.func,
  jobConfig: PropTypes.object,
  /** Classified detail. */
  detail: PropTypes.object,
  /** Callback set data password khi mở form password. */
  setDataAddPassword: PropTypes.func,
  self: PropTypes.object,
  /** `dispatch` app context. */
  dispatch: PropTypes.func
};

export { JobApplyInfoAI };
