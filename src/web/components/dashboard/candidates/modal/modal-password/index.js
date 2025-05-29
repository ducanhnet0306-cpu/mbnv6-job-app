import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import { validationsPassword } from 'utils/validation';
import {
  Button,
  ButtonVariant,
  Input,
  InputWithIcon
} from 'components/common/form';
import { useCountdown } from '@/hooks/use-countdown';
import { Resources } from 'resources';
import { PageLoader } from 'components/common';
import { classifiedServices, otpServices, userServices } from '@/services';
import {
  BackIcon,
  ButtonWapper,
  CloseIcon,
  CouponWrapper,
  EyeIcon,
  ImageWrapper,
  LabelError,
  ModalHeader,
  OTPStep,
  OTPcountdown,
  RegisterPasswordContent,
  SubModalContent,
  SuccessWrapper
} from './style';
import { useAppContext } from '@/context';
import OTPInput from '@/components/common/otp-input';
import Popup, { PopupType } from '@/components/common/popup';

const STEPS = {
  password: {
    headerText: 'Tạo mật khẩu',
    buttonText: 'Tạo mật khẩu',
    name: 'password'
  },
  otp: {
    headerText: 'Xác thực OTP',
    buttonText: 'Xác thực',
    name: 'otp'
  },
  success: {
    headerText: '',
    buttonText: 'Tiếp tục xem hồ sơ',
    name: 'success'
  }
};

export const ModalPassword = ({ onClose }) => {
  const router = useRouter();
  const {
    state: {
      user: { self },
      common: { isMobile }
    }
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(STEPS.password);
  const { counter, resetCounter } = useCountdown(0);
  const [disableButton, setDisableButton] = useState(false);

  const refCaptcha = useRef();

  const {
    register,
    setValue,
    handleSubmit,
    setError,
    getValues,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    if (self?.id > 0) {
      setLoading(false);
    }
  }, [self]);

  const onSubmit = data => {
    switch (step.name) {
      case STEPS.password.name:
        setDisableButton(true);
        sendOtp();
        break;
      case STEPS.otp.name:
        onSubmitHandlerOTP(data);
        break;
      default:
        router.replace(Resources.pages.candidates);
        break;
    }
  };

  const onSubmitHandlerOTP = async data => {
    setDisableButton(true);
    const captcha = refCaptcha.current.execute();

    const resp = await otpServices.verify({
      captcha,
      phone: self.phone,
      otp: data.otp
    });
    data;
    if (resp.success) {
      resetPassword(data, resp.data.otp_verify);
    } else {
      setDisableButton(false);
      setValue(STEPS.otp.name, '');
      setError('otp', { type: 'custom', message: resp.error.message });
    }
  };

  const sendOtp = async () => {
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({
      captcha,
      phone: self.phone
    });
    if (res.success) {
      setStep(STEPS.otp);
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
    setDisableButton(false);
  };

  const reSendOTP = async () => {
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({
      captcha,
      phone: self.phone
    });
    if (res.success) {
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
    setDisableButton(false);
  };

  const resetPassword = async (data, otp_verify) => {
    const resp = await userServices.resetPassword({
      otp: data.otp,
      otp_verify: otp_verify,
      password: data.password,
      phone: self.phone
    });
    if (resp.success) {
      toast.success(resp.data.message);
      setStep(STEPS.success);
    } else {
      toast.error(resp.error.message);
    }
    setDisableButton(false);
  };

  const returnPassword = () => {
    if (step.name == STEPS.otp.name) {
      setStep(STEPS.password);
      setValue(STEPS.password.name, '');
    }
  };

  const handlePosting = async () => {
    const resp = await classifiedServices.postingCheckBlock();

    if (resp.success) {
      window.open(Resources.pages.postingFlow);
    } else {
      toast.error(
        resp.error?.message ||
          'Bạn đã vượt quá 10 tin nháp. Vui lòng mua dịch vụ cho các tin này và thử lại.'
      );
    }
  };

  const renderModalContent = () => (
    <SubModalContent>
      {loading && <PageLoader />}

      <ModalHeader isSuccess={step.name === STEPS.success.name}>
        {step.name === STEPS.otp.name ? (
          <BackIcon onClick={returnPassword} />
        ) : (
          <span />
        )}
        <p>{step.headerText}</p>
        <CloseIcon onClick={onClose} />
      </ModalHeader>

      <CouponWrapper
        className={`form-wrapper ${
          step.name == STEPS.password.name ? '' : 'hidden'
        }`}
      >
        <p className="title">
          Vieclam.net tặng bạn coupon <b>giảm 30.000đ</b> khi mua dịch vụ đăng
          tin trên Muaban.net
        </p>
        <div>
          <div className="label">
            <p>Mã thưởng</p>
            <span className="discount">Giảm 30k</span>
          </div>
          <ul>
            <li>Áp dụng cho dịch vụ VIP1, VIP2, VIP3.</li>
            <li>Sử dụng đến 31/12/2023</li>
          </ul>
        </div>
      </CouponWrapper>
      <RegisterPasswordContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div
            className={`form-wrapper ${
              step.name == STEPS.password.name ? '' : 'hidden'
            }`}
          >
            <label>Số điện thoại</label>
            <Input value={self?.phone || ''} disabled />
          </div>

          <div
            className={`form-wrapper ${
              step.name == STEPS.password.name ? '' : 'hidden'
            }`}
          >
            <label>Mật khẩu</label>
            <InputWithIcon iconPosition="right">
              <Input
                {...register('password', validationsPassword())}
                placeholder="Tạo mật khẩu có ít nhất 6 ký tự"
                aria-invalid={!!errors.password}
                type={showPassword ? 'text' : 'password'}
              />
              <EyeIcon
                type="button"
                show={showPassword}
                onClick={() => setShowPassword(!showPassword)}
              />
            </InputWithIcon>
            {errors.password && (
              <LabelError>
                <span>{errors.password.message}</span>
              </LabelError>
            )}
          </div>

          {step.name == STEPS.otp.name && (
            <OTPStep>
              <OTPInput
                onChange={v => setValue('otp', v)}
                value={getValues('otp')}
                error={errors?.otp?.message}
                register={register('otp', {
                  required: 'Thiếu mã OTP',
                  validate: value => value.length == 6 || 'OTP phải đủ 6 số'
                })}
              />
              <p className="notice-otp">
                Mã OTP gồm 6 số được gửi đến{' '}
                <span className="special">{self.phone}</span>
              </p>
              <OTPcountdown>
                <p>Không nhận được mã?&nbsp;</p>
                {counter > 0 ? (
                  <span>Gửi lại({counter})</span>
                ) : (
                  <button
                    type="button"
                    onClick={e => {
                      reSendOTP();
                    }}
                  >
                    Gửi lại
                  </button>
                )}
              </OTPcountdown>
            </OTPStep>
          )}

          {step.name == STEPS.success.name && (
            <SuccessWrapper>
              <h2>Tạo mật khẩu và lưu mã thưởng thành công</h2>
              <p>
                Bạn đã tạo mật khẩu và lưu mã thưởng thành công. <br />
                Đăng tin ngay để không bỏ lỡ ưu đãi này.
              </p>
              <ImageWrapper>
                <img src="/images/coupon.png" alt="" />
              </ImageWrapper>
            </SuccessWrapper>
          )}

          <ButtonWapper>
            <Button
              variant={ButtonVariant.solidBlue}
              type="submit"
              disabled={disableButton}
            >
              {step.buttonText}
            </Button>

            {step.name === STEPS.success.name && (
              <Button variant={ButtonVariant.ghost} onClick={handlePosting}>
                Đăng tin ngay với mã thưởng
              </Button>
            )}
            {step.name === STEPS.password.name && (
              <Button
                variant={ButtonVariant.ghost}
                onClick={onClose}
                disabled={disableButton}
              >
                Bỏ qua
              </Button>
            )}
          </ButtonWapper>

          <ReCaptcha ref={refCaptcha} />
        </form>
      </RegisterPasswordContent>
    </SubModalContent>
  );

  return (
    <>
      <Popup
        open
        onClose={onClose}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        width="400px"
        closeWhenClickOutside={false}
        body={renderModalContent()}
      />
    </>
  );
};
