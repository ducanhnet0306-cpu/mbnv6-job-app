import { useState } from 'react';
import styled from 'styled-components';
import { Constant, Resources } from 'resources';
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
import { useCountdown } from 'hooks/useCountdown';
import { otpServices, userServices } from '@/services';
import { IconWrapper, ModalHeader } from '../style';
import { numberOnly } from '@/utils/common';
import { storage } from '@/browser/storage';
import { userAction } from '@/context/actions/user-action';
import { validationsPhone } from '@/utils/validation';
import { ErrorSpan } from '@/components/common/recruit/style';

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

  .input-wrap {
    text-align: left;
    input {
      height: 40px;
    }
  }

  p.notice {
    font-size: 14px;
    line-height: 21px;

    .phone {
      color: var(--default);
    }
  }
`;

const OTPcountdown = styled.div`
  display: flex;
  align-items: center;
  span {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
  }
  p {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }
  button {
    color: #0b74e5;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    background-color: transparent;
    border: none;
  }
`;

const BackIcon = styled.button`
  background: url('/icons/chevron-left.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const InputWrap = styled.div`
  ${device.down.lg`
    width: 340px;
  `}
  width: 400px;
  position: relative;
  display: flex;
  margin-bottom: 16px;
  margin: 0 auto;
  input {
    width: 100%;
    height: 40px;
    font-size: 24px;
    outline: none;
    background: transparent;
    position: absolute;
    inset: 0px 0px 0px 15px;
    letter-spacing: 45.5px;
    font-family: courier;
    z-index: 1;
    padding-left: 28.4px;
    ${device.down.lg`
      letter-spacing: 37.4px;
      padding-left: 21.5px;
      inset: 0px 0px 0px 10px;
    `}
  }
`;
const InputStyled = styled.div`
  display: flex;
  margin: 0 auto;
  width: 340px;
  ${device.down.lg`
    width: 300px;
  `}
  position: relative;
  box-sizing: border-box;
  justify-content: space-between;
  div {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    font-size: 24px;
    border: 1px solid var(--cement-light);
  }
`;

const RenderEmail = ({ item, moveBack, setValueForm }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const onSubmit = data => {
    setValueForm(item.name, data.email);
    moveBack();
  };

  const onChangeEmail = value => {
    setValue(item.name, value, { shouldValidate: true });
  };

  return (
    <SubModalContent>
      <ModalHeader>
        <IconWrapper type="button" smaller={true}></IconWrapper>
        <p>{item.placeholder}</p>
        <IconWrapper type="button" smaller={true} onClick={moveBack}>
          <CloseIcon />
        </IconWrapper>
      </ModalHeader>
      <ValidateContent>
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="input-wrap">
            <Input
              //-----------Hiện tại chưa có validationsEmail nên tạm thời đóng code lại----------------
              // {...register(item.name, {
              //   ...validationsEmail,
              //   maxLength: {
              //     value: 150,
              //     message: 'Độ dài tối đa là 150 ký tự'
              //   },
              //   onChange: e => {
              //     onChangeEmail(e.target.value);
              //   }
              // })}
              placeholder="Nhập địa chỉ email"
              aria-invalid={!!errors[item.name]}
            />
            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}
          </div>
          <button className="btn-submit" type="submit">
            Áp dụng
          </button>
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
  setIsCandidate,
  clearErrorsForm,
  self,
  dispatch
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    getValues,
    setError,
    reset,
    watch,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const [captcha, setCaptcha] = useState('');
  const [step, setStep] = useState(verifyPhoneSteps.input);
  const [disableButton, setDisableButton] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [candidate, setCandidate] = useState(false);
  const { counter, resetCounter } = useCountdown(0);

  const onChangePhone = value => {
    setValue(item.name, numberOnly(value));
  };

  const onCheckPhone = data => {
    checkPhoneExist(data.phone);
  };

  const onLoginSuccess = async token => {
    storage.setCache(Constant.storageKey.token, token);
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({ type: userAction.LOGIN, payload: { self: { ...resp.data } } });
    }
  };

  const checkPhoneExist = async phone => {
    setDisableButton(true);

    const resp = await userServices.checkPhoneExist({ phone });
    if (resp.success) {
      if (self && resp.data) {
        setError('phone', {
          message: 'Số điện thoại đã có hồ sơ, vui lòng dùng số khác'
        });
      } else {
        sendOtp(phone, resp.data);
        setCandidate(resp.data);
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
      setStep(verifyPhoneSteps.otp);
      setOtpError('');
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
      is_candidate: candidate
    });
    if (res.success) {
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
      if (self && !self.phone) {
        addPhone(data, resp.data.otp_verify);
      } else {
        registerUserByPhone(data, resp.data.otp_verify);
      }
    } else {
      setDisableButton(false);
      setValue('otp', '');
      setOtpError(resp.error.message);
    }
  };

  const addPhone = async (data, otp_verify) => {
    const resp = await userServices.addPhone({
      phone: data.phone,
      otp: data.otp,
      otp_verify
    });

    if (resp.success) {
      // TODO: Get self after add new phone.
      setValueForm(item.name, data.phone);
      clearErrorsForm(item.name);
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
      setValueForm(item.name, data.phone);
      setIsCandidate(resp.data.is_exists_candidate);
      onLoginSuccess(resp.data.access_token);
      setDataAddPassword({
        otp: data.otp,
        phone: data.phone,
        otp_verify
      });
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
          <form onSubmit={handleSubmit(onCheckPhone)} autoComplete="off">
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
            >
              {step.buttonText}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleSubmit(onVerifyOTP)}>
            <InputWrap>
              <InputStyled>
                <div id="___box_1"></div>
                <div id="___box_2"></div>
                <div id="___box_3"></div>
                <div id="___box_4"></div>
                <div id="___box_5"></div>
                <div id="___box_6"></div>
              </InputStyled>
              <input
                {...register('otp', {
                  required: true,
                  validate: value => value.length == 6 || 'OTP phải đủ 6 số.',
                  onChange: e => {
                    setValue(e.target.name, numberOnly(e.target.value));
                  }
                })}
                type="tel"
                maxLength="6"
              />
            </InputWrap>

            <div className="notice">
              <p className="sent-info">
                Mã OTP gồm 6 số được gửi đến{' '}
                <span className="phone">{getValues(item.name)}</span>
              </p>

              {otpError && (
                <div>
                  <InputError>{otpError}</InputError>
                </div>
              )}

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

      <ReCaptcha onResolved={token => setCaptcha(token)} executeOnLoad />
    </SubModalContent>
  );
};

export const ValidateCandidateModal = props => {
  const {
    active,
    setActive,
    item,
    jobConfig,
    setValueForm,
    setDataAddPassword,
    setIsCandidate,
    clearErrorsForm,
    self,
    dispatch
  } = props;

  return (
    <>
      <SubModalBackDrop active={active} />
      <SubModalWrapper active={active}>
        <SubModalDialog>
          {item.name == Constant.input_type.phone ? (
            <RenderPhone
              item={item}
              moveBack={() => setActive(false)}
              setValueForm={setValueForm}
              setDataAddPassword={setDataAddPassword}
              setIsCandidate={setIsCandidate}
              clearErrorsForm={clearErrorsForm}
              self={self}
              dispatch={dispatch}
            />
          ) : (
            <RenderEmail
              item={item}
              moveBack={() => setActive(false)}
              setValueForm={setValueForm}
            />
          )}
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
