import {
  BackButton,
  Button,
  Content,
  DotWrapper,
  Form,
  HeaderMobile,
  HeaderPC,
  ImageContent,
  InputWrapper,
  LeftContent,
  LoginWrapper,
  OTPButtons,
  OTPCountdown,
  OtpWrapper,
  PhoneInfo,
  PhoneStep,
  RightContent
} from './style';
import { Constant, Resources } from 'resources';
import { useForm } from 'react-hook-form';
import { validationsPhone } from 'utils/validation';
import { useRef, useState } from 'react';
import OTPInput from 'components/common/otp-input';
import GoogleRecaptcha from 'components/common/captcha/google-recaptcha';
import { toast } from 'react-toastify';
import { numberOnly } from '@/utils/common';
import { jobseekerServices, otpServices, userServices } from '@/services';
import { useCountdown } from '@/hooks/use-countdown';
import { userAction } from '@/context/actions/user-action';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '../common/popup';

const defaultValues = { phone: '', captcha: '', otp: '' };

const Step = { phone: 'phone', otp: 'otp' };

const LoginModal = ({ onClose, isSubModal }) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const [step, setStep] = useState(Step.phone);

  const [loading, setLoading] = useState(false);
  const { counter, resetCounter } = useCountdown(0);

  const refCaptcha = useRef();

  const {
    register,
    setError,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onBlur' });

  const onSubmit = data => {
    if (step === Step.phone) {
      sendOtp(data);
    } else if (step === Step.otp) {
      onVerify(data);
    }
  };

  const onChangePhone = e => {
    const value = numberOnly(e.target.value);
    setValue('phone', value);
  };

  const sendOtp = async data => {
    setLoading(true);

    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({ captcha, phone: data.phone });
    if (res.success) {
      setStep(Step.otp);
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }

    setLoading(false);
  };

  const reSendOTP = async () => {
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({ captcha, phone: getValues('phone') });
    if (res.success) {
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
  };

  const onVerify = async data => {
    setLoading(true);
    const captcha = await refCaptcha.current.execute();

    const { phone, otp } = data;

    const resp = await otpServices.verify({ captcha, phone, otp });

    if (resp.success) {
      loginByOtp(otp);
    } else {
      setError('otp', { type: 'custom', message: resp.error.message });
    }

    setLoading(false);
  };

  const loginByOtp = async otp => {
    const { phone } = getValues();
    const resp = await userServices.loginOtp({ otp, phone });
    if (resp.success) {
      onLoginSuccess(resp.data.token);
    } else {
      toast.error(resp.error.message);
    }
  };

  const onLoginSuccess = token => {
    storage.setCache(Constant.storageKey.token, token);
    getSelf();
    getJobSeeker();
  };

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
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

  const renderPhone = () => (
    <>
      <ImageContent className="mobile-only">
        <img
          alt="login"
          src="/images/detail/login.png"
          width={140}
          height={143}
        />
        <span>
          Chúng tôi có thể hỗ trợ bạn tốt hơn khi đăng nhập. Đừng lo, thông tin
          của bạn sẽ được bảo mật
        </span>
      </ImageContent>

      <PhoneStep>
        <InputWrapper>
          <span className="label" htmlFor="phone">
            Số điện thoại
          </span>
          <input
            {...register('phone', validationsPhone())}
            onChange={onChangePhone}
            type="text"
            placeholder="Nhập số điện thoại bạn muốn sử dụng"
            maxLength="10"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <span className="error">{errors.phone.message}</span>
          )}
        </InputWrapper>

        <Button type="submit" disabled={loading}>
          Tiếp tục
        </Button>
      </PhoneStep>
    </>
  );

  const renderOtp = () => (
    <>
      <PhoneInfo>
        Một mã xác thực gồm 6 chữ số đã được gửi tới số điện thoại{' '}
        <b>{getValues('phone')}</b>
      </PhoneInfo>

      <OtpWrapper>
        <div className="label">Nhập mã OTP</div>
        <OTPInput
          onChange={v => setValue('otp', v)}
          value={getValues('otp')}
          error={errors?.otp?.message}
          className="otp-input"
          register={register('otp', {
            required: 'Bạn cần nhập mã OTP trước',
            validate: value => value.length == 6 || 'OTP phải đủ 6 số'
          })}
        />
      </OtpWrapper>

      <OTPCountdown>
        <span>
          Không nhận được mã?
          {counter > 0 && <span> Gửi lại sau {counter} giây</span>}{' '}
        </span>
        {counter === 0 && (
          <button
            type="button"
            onClick={e => {
              reSendOTP();
            }}
          >
            Gửi lại
          </button>
        )}
      </OTPCountdown>

      <OTPButtons>
        <Button type="submit" disabled={loading} isVerify>
          Xác thực
        </Button>
        <BackButton onClick={() => setStep(Step.phone)}>Quay lại</BackButton>
      </OTPButtons>
    </>
  );

  const renderContent = () => (
    <LoginWrapper>
      <Content>
        <LeftContent className="pc-only">
          <div className="logo-wrapper">
            <img alt="logo" src={Resources.icon.logo} width={161} height={24} />
          </div>

          <ImageContent>
            <img
              alt="login"
              src="/images/detail/login.png"
              width={195}
              height={198}
            />
            <span>
              Chúng tôi có thể hỗ trợ bạn tốt hơn khi đăng nhập. Đừng lo, thông
              tin của bạn sẽ được bảo mật
            </span>
          </ImageContent>
        </LeftContent>

        <RightContent>
          <HeaderPC className="pc-only">
            <div className="title">
              {step === Step.phone
                ? 'Đăng nhập để tiếp tục'
                : 'Xác thực số điện thoại'}
            </div>
            <button className="close-icon " type="button" onClick={onClose} />
          </HeaderPC>

          <HeaderMobile className="mobile-only">
            <button className="close-icon " type="button" onClick={onClose}>
              <img
                alt="close"
                src="/icons/x-button.svg"
                width={24}
                height={24}
              />
            </button>

            <span className="title">
              {step === Step.phone
                ? 'Đăng nhập để tiếp tục'
                : 'Xác thực số điện thoại'}
            </span>
          </HeaderMobile>

          <Form onSubmit={handleSubmit(onSubmit)}>
            {step === Step.phone ? renderPhone() : renderOtp()}

            <GoogleRecaptcha ref={refCaptcha} />
          </Form>
        </RightContent>
      </Content>

      <Content>
        <LeftContent className="pc-only" />
        <RightContent>
          <DotWrapper>
            {Object.keys(Step).map(key => (
              <span
                key={key}
                className={'dot' + (Step[key] === step ? ' active' : '')}
              />
            ))}
          </DotWrapper>
        </RightContent>
      </Content>
    </LoginWrapper>
  );

  return (
    <Popup
      open
      onClose={onClose}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      width="704px"
      height={isMobile ? '100%' : '500px'}
      pinMarginTop="99px"
      body={renderContent()}
      isSubModal={isSubModal}
    />
  );
};

export default LoginModal;
