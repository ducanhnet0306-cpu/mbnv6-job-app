import { useState } from 'react';
import styled from 'styled-components';
import { Constant } from 'resources';
import { device } from 'styles/break-points';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import {
  Button,
  ButtonVariant,
  Input,
  InputError
} from 'components/common/form';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useCountdown } from '@/hooks/use-countdown';
import { jobseekerServices, otpServices, userServices } from '@/services';
import { CloseIcon, ModalHeader } from '../style';
import { numberOnly } from '@/utils/common';
import { storage } from '@/browser/storage';
import { userAction } from '@/context/actions/user-action';
import { validationsEmail, validationsPhone } from '@/utils/validation';
import { ErrorSpan } from '@/components/common/recruit/style';
import OTPInput from '@/components/common/otp-input';

const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9002;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  top: 0;
  ${device.down.lg`
    top: 30%;
  `}
`;

export const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    margin: 20px auto;
    min-height: calc(100% - 60px);
    max-width: 400px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;

export const SubModalContent = styled.div`
  padding-bottom: 24px;
  width: 490px;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: 100%;
  `}
  ${device.up.lg`
    margin: 0px auto;
  `}
`;

const SubModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
`;

const ValidateContent = styled.div`
  margin-top: 24px;
  background-color: var(--state-white);
  padding: 0 16px;
  border-radius: 0 0 16px 16px;

  ${device.down.lg`
    height: calc(100vh - 100px);
  `}

  form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  p.text-describle {
    font-size: 14px;
    line-height: 21px;
    text-align: center;
    color: #000;
  }

  .notice {
    display: flex;
    flex-direction: column;
    gap: 8px;

    p.sent-info {
      font-size: 14px;
      line-height: 21px;

      .phone {
        color: var(--default);
      }
    }
  }
`;

const OTPcountdown = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  p {
    color: #808089;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  span {
    color: #808089;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  button {
    color: #0b74e5;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    background-color: transparent;
    border: none;
  }
`;

const BackIcon = styled.button`
  background: url('/icons/chevron-left.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

/** initialValue */
const RenderEmail = ({
  item,
  moveBack,
  setValueForm,
  valueForm,
  initialValue
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { [item.name]: valueForm } });

  const onSubmit = data => {
    setValueForm(item.name, data.email, {
      shouldDirty: initialValue !== data.email
    });
    moveBack();
  };

  return (
    <SubModalContent>
      <ModalHeader>
        <span />
        <p>Thêm email</p>
        <CloseIcon onClick={moveBack} />
      </ModalHeader>

      <ValidateContent>
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div>
            <Input
              {...register(item.name, {
                ...validationsEmail(),
                maxLength: {
                  value: 150,
                  message: 'Độ dài tối đa là 150 ký tự'
                },
                onChange: e => {
                  setValue(item.name, e.target.value);
                }
              })}
              placeholder="Nhập địa chỉ email"
              aria-invalid={!!errors[item.name]}
            />
            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}
          </div>
          <Button type="submit" variant={ButtonVariant.solidBlue}>
            Áp dụng
          </Button>
        </form>
      </ValidateContent>
    </SubModalContent>
  );
};

const verifyPhoneSteps = {
  input: {
    label: 'Thêm số điện thoại',
    buttonText: 'Lấy mã xác thực',
    name: 'input'
  },
  otp: {
    label: 'Xác thực OTP',
    buttonText: 'Xác thực',
    name: 'otp'
  }
};

const RenderPhone = ({
  item,
  moveBack,
  setValueForm,
  setDataAddPassword,
  clearErrorsForm,
  self,
  dispatch,
  successToast
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    setError,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const [captcha, setCaptcha] = useState('');
  const [triggerCaptcha, setTriggerCaptcha] = useState(false);
  const [step, setStep] = useState(verifyPhoneSteps.input);
  const [disableButton, setDisableButton] = useState(false);
  const [isCandidate, setIsCandidate] = useState(false);
  const { counter, resetCounter } = useCountdown(0);

  const onChangePhone = value => {
    setValue(item.name, numberOnly(value));
  };

  const onCheckPhone = data => {
    checkPhoneExist(data.phone);
  };

  const onLoginSuccess = token => {
    storage.setCache(Constant.storageKey.token, token);
    getSelf();
    getJobSeeker();
  };

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({ type: userAction.LOGIN, payload: { self: { ...resp.data } } });
    }
  };

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    }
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
          dataLayer.push({
            event: 'verified_phone_number_error'
          });

          setError('phone', {
            message: 'Số điện thoại đã có hồ sơ, vui lòng dùng số khác'
          });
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
      setStep(verifyPhoneSteps.otp);
      resetCounter(60);
    } else {
      toast.error(resp.error.message);
    }
    setDisableButton(false);
  };

  const reSendOTP = async () => {
    const res = await otpServices.send({
      captcha,
      phone: getValues('phone'),
      is_register: true,
      is_candidate: isCandidate
    });
    if (res.success) {
      setTriggerCaptcha(true);
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
    setDisableButton(false);
  };

  const onVerifyOTP = async data => {
    setDisableButton(true);
    const resp = await otpServices.verify({
      captcha,
      phone: data.phone,
      otp: data.otp
    });

    if (resp.success) {
      setTriggerCaptcha(true);
      if (self && !self.phone) {
        addPhone(data, resp.data.otp_verify);
      } else {
        registerUserByPhone(data, resp.data.otp_verify);
      }
    } else {
      setError('otp', { type: 'custom', message: resp.error.message });
    }
    setDisableButton(false);
  };

  const addPhone = async (data, otp_verify) => {
    const resp = await userServices.addPhone({
      phone: data.phone,
      otp: data.otp,
      otp_verify
    });

    if (resp.success) {
      if (successToast) {
        toast.success(successToast);
      }
      setValueForm(item.name, data.phone);
      clearErrorsForm(item.name);
      await getSelf();
      moveBack();
    } else {
      toast.error(resp.error.message);
    }
  };

  const registerUserByPhone = async (data, otp_verify) => {
    const resp = await userServices.register({
      captcha,
      phone: data.phone,
      password: '',
      otp: data.otp,
      otp_verify,
      is_candidate: true
    });

    if (resp.success) {
      if (successToast) {
        toast.success(successToast);
      }
      setTriggerCaptcha(true);
      setValueForm(item.name, data.phone);
      onLoginSuccess(resp.data.access_token);
      // User chưa tồn tại, cần tạo mới mật khẩu.
      if (!resp.data.is_exists_candidate) {
        setDataAddPassword({
          id: resp.data.id,
          otp: data.otp,
          phone: data.phone,
          otp_verify
        });
      }
      clearErrorsForm(item.name);
      moveBack();
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <SubModalContent>
      <ModalHeader>
        {step.name === verifyPhoneSteps.otp.name ? (
          <BackIcon onClick={() => setStep(verifyPhoneSteps.input)} />
        ) : (
          <span />
        )}
        <p>{step.label}</p>

        <CloseIcon onClick={moveBack} />
      </ModalHeader>

      <ValidateContent>
        {step.name == verifyPhoneSteps.input.name ? (
          <form
            onSubmit={handleSubmit(onCheckPhone)}
            autoComplete="off"
            id="add-phone"
          >
            <p className="text-describle">
              Cần xác thực số điện thoại để có thể ứng tuyển và nhận thêm gợi ý
              các việc làm phù hợp mỗi ngày
            </p>

            <div>
              <Input
                {...register(item.name, {
                  ...validationsPhone(),
                  onChange: e => {
                    onChangePhone(e.target.value);
                  }
                })}
                maxLength={item.max_length}
                placeholder="Nhập số điện thoại liên hệ"
                aria-invalid={item.is_required ? !!errors[item.name] : false}
              />
              {errors[item.name] && (
                <InputError>{errors[item.name].message}</InputError>
              )}
            </div>

            <Button
              type="submit"
              disabled={disableButton}
              variant={ButtonVariant.solidBlue}
              form="add-phone"
            >
              {step.buttonText}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleSubmit(onVerifyOTP)}>
            <OTPInput
              onChange={v => setValue('otp', v)}
              error={errors?.otp?.message}
              register={register('otp', {
                required: 'Thiếu mã OTP',
                validate: value => value.length == 6 || 'OTP phải đủ 6 số'
              })}
            />

            <div className="notice">
              <p className="sent-info">
                Mã OTP gồm 6 số được gửi đến{' '}
                <span className="phone">{getValues(item.name)}</span>
              </p>

              <OTPcountdown>
                <p>Không nhận được mã?&nbsp;</p>
                {counter > 0 ? (
                  <span>Gửi lại({counter})</span>
                ) : (
                  <button type="button" onClick={reSendOTP}>
                    Gửi lại
                  </button>
                )}
              </OTPcountdown>
            </div>

            <Button
              type="submit"
              disabled={disableButton}
              variant={ButtonVariant.solidBlue}
            >
              {step.buttonText}
            </Button>
          </form>
        )}
      </ValidateContent>

      <ReCaptcha
        onResolved={token => setCaptcha(token)}
        executeOnLoad
        triggerCaptcha={triggerCaptcha}
        setTriggerCaptcha={setTriggerCaptcha}
      />
    </SubModalContent>
  );
};

export const AddPhoneModal = ({
  active,
  setActive,
  item,
  setValueForm,
  setDataAddPassword,
  clearErrorsForm,
  self,
  dispatch,
  successToast
}) => {
  return (
    <>
      <SubModalBackDrop active={active} />
      <SubModalWrapper active={active}>
        <SubModalDialog>
          <RenderPhone
            item={item}
            moveBack={() => setActive(false)}
            setValueForm={setValueForm}
            setDataAddPassword={setDataAddPassword}
            clearErrorsForm={clearErrorsForm}
            self={self}
            dispatch={dispatch}
            successToast={successToast}
          />
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};

export const AddEmailModal = props => {
  const { active, setActive, item, setValueForm, valueForm, initialValue } =
    props;

  return (
    <>
      <SubModalBackDrop active={active} />
      <SubModalWrapper active={active}>
        <SubModalDialog>
          <RenderEmail
            item={item}
            moveBack={() => setActive(false)}
            setValueForm={setValueForm}
            valueForm={valueForm}
            initialValue={initialValue}
          />
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
