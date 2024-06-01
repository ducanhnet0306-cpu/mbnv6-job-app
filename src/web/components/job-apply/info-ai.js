import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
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

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;
`;

export const BlockDetail = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 16px;
  }
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const MessageWrapper = styled.div`
  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    color: #ffffff;
  }
  span {
    font-weight: 700;
  }
`;

const WrapperStack = styled(Stack)`
  gap: 24px;
`;
const WrapperItem = styled(Stack)`
  gap: 16px;
  .content-item {
    > h3 {
      span {
        color: red;
        margin-left: 2px;
      }
    }
  }
`;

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
    onApplyExistInfo
  } = props;

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openOTP, setOpenOTP] = useState(false);
  const [isQuit, setIsQuit] = useState(false);
  const [uid, setUID] = useState('');
  const [loading, setLoading] = useState(false);
  const [openDetail, setOpenDetail] = useState(false);
  const [dataModalDetail, setDataModalDetail] = useState({});
  const [statusCV, setStatusCV] = useState('');
  const [isCandidate, setIsCandidate] = useState(false);
  const [captcha, setCaptcha] = useState('');
  const [triggerCaptcha, setTriggerCaptcha] = useState(false);
  const { counter, resetCounter } = useCountdown(0);
  const [disableButton, setDisableButton] = useState(false);
  const [dataAI, setDataAI] = useState('');
  const {
    state: {
      user: { self, authorized, jobseeker }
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
    setError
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

      // const res = await aIServices.getProfileSuggestions(data);
      // if (res.success) {
      //   let values = { ...data };
      //   let about = res.data;
      //   setValue('about', about);
      //   values = { ...values, about };
      //   setDataModalDetail(values);
      //   setStatusCV(Constant.status_cv.new);

      //   setOpenDetail(true);
      // } else {
      //   toast.error(res.error.message);
      // }

      let values = { ...data };
      let about = 'Mô tả âI';
      setValue('about', about);
      values = { ...values, about };
      setDataAI(about);
      setDataModalDetail(values);
      setStatusCV(Constant.status_cv.new);

      setOpenDetail(true);

      setLoading(false);
    }
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const onOpenDetail = async () => {
    if (jobseeker) {
      setDataModalDetail(jobseeker);
      setStatusCV(Constant.status_cv.old);
      setOpenDetail(true);
    }
  };

  const onCloseDetail = () => setOpenDetail(false);

  const aboutItem = applyJobConfigAI.find(i => i.id === 104)?.items[0];

  const isAuthorized = () => {
    if (!authorized) {
      setError('phone', {
        type: 'custom',
        message: 'Bạn cần xác thực số điện thoại để tạo hồ sơ'
      });
    }
    return authorized;
  };

  const onApplyJobWithData = async data => {
    let applyParams = { ...data };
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
      if (self) {
        // Chưa có sđt (oauth) + input.phone chưa tồn tại -> thêm sđt.
        if (!self.phone && !resp.data) {
          sendOtp(phone, resp.data);
          setIsCandidate(resp.data);
        } else {
          getSelf();
        }
      } else {
        sendOtp(phone, resp.data);
        setIsCandidate(resp.data);
      }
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

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({ type: userAction.LOGIN, payload: { self: { ...resp.data } } });
    }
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
              <span> Tạo hồ sơ và ứng tuyển</span>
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
        />
      )}

      {openDetail && (
        <ModalDetailAI
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
          onClose={onCloseDetail}
          values={dataModalDetail}
          detail={detail}
          statusCV={statusCV}
          setValue={setValue}
          getValues={getValues}
          item={aboutItem}
          errors={errors}
          control={control}
          onApplyExistInfo={onApplyExistInfo}
          onApplyJobWithData={() => {
            setOpenDetail(false), onApplyJobWithData;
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
