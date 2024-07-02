import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Constant } from '@/resources';
import { ModalOptionRecruit } from './sub-modal/option-recruit';
import { ModalConfirmQuit } from './sub-modal/confirm-quit';
import { aIServices, jobServices, otpServices, userServices } from '@/services';
import { storage } from '@/browser/storage';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import Popup, { PopupType } from '../common/popup';
import { Button, ButtonVariant } from '../common/form';
import { applyJobConfigAI } from './info-apply/data-ai';
import { DescriptionAI } from './info-apply/description-ai';
import { InputRender } from '../common/recruit-ai/input-render';
import ModalDetailAI from './info-apply/modal-detail';
import LoadingApplyAI from './loading';
import { VerifiedOTPModal } from './sub-modal/verified-otp';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import { useCountdown } from '@/hooks/use-countdown';
import { useAppContext } from '@/context';
import {
  BlockDetail,
  MessageWrapper,
  ModalInputWrapper,
  Stack,
  WrapperItem,
  WrapperStack
} from './style';

const MessageAddPhoneSuccess = () => {
  return (
    <MessageWrapper>
      <p>Thêm số điện thoại thành công</p>
      <p>
        <span>{`"Ứng tuyển"`} </span>để gửi hồ sơ tới nhà tuyển dụng
      </p>
    </MessageWrapper>
  );
};

const ApplyFormId = 'apply-job';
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
  const [captcha, setCaptcha] = useState('');
  const [triggerCaptcha, setTriggerCaptcha] = useState(false);
  const { counter, resetCounter } = useCountdown(0);
  const [disableButton, setDisableButton] = useState(false);

  const [dataAI, setDataAI] = useState('');

  const [verified, setVerified] = useState(false);

  const [aboutValue, setAboutValue] = useState('');

  const {
    state: {
      user: { self }
    }
  } = useAppContext();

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

  useEffect(() => {
    const uid = storage.getCache(Constant.storageKey.uid);
    if (uid) {
      setUID(uid);
    } else {
      getUid();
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
    if (isAuthorized()) {
      setLoading(true);

      setAboutValue(data.about);
      const res = await aIServices.getProfileSuggestions(data);

      setTimeout(() => {
        if (res.success) {
          let values = { ...data };
          let about = res.data.cv;
          setValue('about', about);
          values = { ...values, about };
          setDataAI(about);
          setDataModalDetail(values);
          setJobseekerStatus(Constant.status_cv.new);

          setOpenDetail(true);
        } else {
          toast.error(res.error.message);
        }
        setLoading(false);
      }, 3000);
    }
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const onOpenDetail = async () => {
    if (jobseeker) {
      setDataModalDetail(jobseeker);
      setJobseekerStatus(Constant.status_cv.old);
      setOpenDetail(true);
    }
  };

  const onCloseDetail = () => {
    if (Constant.status_cv.old !== jobseekerStatus) {
      setValue('about', aboutValue);
      setAboutValue('');
    }
    setOpenDetail(false);
    setJobseekerStatus(Constant.status_cv.new);
  };

  const aboutItem = applyJobConfigAI.find(i => i.id === 104)?.items[0];

  const isAuthorized = () => {
    if (!verified) {
      getHeightForm();
      setError('phone', {
        type: 'custom',
        message: 'Bạn cần xác thực số điện thoại để tạo hồ sơ'
      });
    }
    return verified;
  };

  const onApplyJobWithData = async data => {
    let applyParams = { ...data, skills: data.about, about: aboutValue };

    applyParams.classified_id = detail.id;
    applyParams.recruiter_id = detail.user_id;
    if (self) {
      applyParams.user_id = self.id;
    } else {
      applyParams.user_uid = uid;
    }

    const res = await jobServices.jobApply(applyParams);
    if (res.success) {
      pushApplySuccessGA(data);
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

  const getHeightForm = () => {
    const scrollElement = document.getElementById(ApplyFormId);
    const modalContainerElement = scrollElement.parentElement;
    modalContainerElement.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  return (
    <>
      <Popup
        open
        onClose={() => setIsQuit(true)}
        type={PopupType.mobileFull}
        closeWhenClickOutside={false}
        headerConfig={{ title: 'Ứng tuyển' }}
        body={
          loading ? (
            <LoadingApplyAI />
          ) : (
            <ModalInputWrapper>
              <form
                onSubmit={handleSubmit(onApplyJobAI)}
                autoComplete="off"
                id={ApplyFormId}
              >
                <WrapperStack>
                  {applyJobConfigAI.map(ele => (
                    <BlockDetail key={ele.id}>
                      <WrapperItem>
                        {ele.description_ai && (
                          <DescriptionAI description={ele.description_ai} />
                        )}
                        <div className="content-item">
                          <h3 className="label">
                            {ele.label}
                            {ele.is_required && <span>*</span>}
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
                              />
                            ))}
                          </Stack>
                        </div>
                      </WrapperItem>
                    </BlockDetail>
                  ))}
                </WrapperStack>
              </form>
            </ModalInputWrapper>
          )
        }
        footer={
          loading ? (
            ''
          ) : (
            <Button
              type="submit"
              form={ApplyFormId}
              variant={ButtonVariant.solidGreen}
            >
              <img
                alt=""
                src="/icons/ai-apply-button.svg"
                width={20}
                height={20}
              />
              <span> Tạo hồ sơ với AI </span>
            </Button>
          )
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
          setTriggerCaptcha={setTriggerCaptcha}
          captcha={captcha}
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
          item={aboutItem}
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

      <ReCaptcha
        onResolved={token => setCaptcha(token)}
        executeOnLoad
        triggerCaptcha={triggerCaptcha}
        setTriggerCaptcha={setTriggerCaptcha}
      />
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
