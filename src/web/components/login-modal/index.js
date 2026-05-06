import {
  ActionWrapper,
  AnotherLogin,
  BackButton,
  Button,
  ContactInfo,
  ContentForm,
  ContentWrapper,
  FooterWrapper,
  ForgotPasswordWrapper,
  Form,
  Header,
  HighlightPhone,
  HotlineContent,
  HotlineWrapper,
  LoginByGoogle,
  LoginWrapper,
  LogoWrapper,
  OTPButtons,
  OTPCountdown,
  OtpWrapper,
  PasswordWrapper,
  PhoneInfo,
  PhoneStep,
  PhoneWrapper,
  SubTitle,
  Title
} from './style';
import { Constant, MBNUrl, Resources } from '@/resources';
import { useForm } from 'react-hook-form';
import { useEffect, useRef, useState } from 'react';
import OTPInput from '@/components/common/otp-input';
import GoogleRecaptcha from '@/components/common/captcha/google-recaptcha';
import { toast } from 'react-toastify';
import {
  inboxServices,
  jobseekerServices,
  jobServices,
  otpServices,
  userServices
} from '@/services';
import { useCountdown } from '@/hooks/use-countdown';
import { userAction } from '@/context/actions/user-action';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '../common/popup';
import { trackingContact } from '@/utils/listing';
import { storage } from '@/browser/storage';
import { InputPasswordItem, InputPhoneItem } from '../common/login-popup/style';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { useRouter } from 'next/navigation';

const defaultValues = { phone: '', captcha: '', otp: '', password: '' };

const Step = {
  phone: 'phone',
  otp: 'otp',
  otp_forgot_password: 'otp_forgot_password',
  password: 'password',
  forgot_password: 'forgot_password',
  update_password: 'update_password'
};

const titles = {
  phone: 'Đăng nhập / Đăng ký',
  otp: 'Xác thực số điện thoại',
  otp_forgot_password: 'Xác thực số điện thoại',
  password: 'Nhập mật khẩu',
  forgot_password: 'Quên mật khẩu',
  update_password: 'Tạo mật khẩu mới'
};

const LoginModal = ({ detail, onClose, open }) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();

  const [step, setStep] = useState(Step.phone);
  const [isUpdatePassword, setIsUpdatePassword] = useState(false);
  const [dataOtp, setDataOtp] = useState({});
  const [loading, setLoading] = useState(false);
  const [hotline, setHotline] = useState('');
  const { counter, resetCounter } = useCountdown(0);

  const refCaptcha = useRef();
  const popupRef = useRef(null);
  const calledRef = useRef(false);

  const {
    register,
    getValues,
    setValue,
    setFocus,
    handleSubmit,
    trigger,
    reset,
    setError,
    watch,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onBlur' });

  useEffect(() => {
    if (!getValues('phone') || calledRef.current) return;
    calledRef.current = true;
    getHotline(getValues('phone'));
  }, [getValues('phone')]);

  const onSubmit = async data => {
    if (step === Step.phone) {
      try {
        const tokens = storage.getCache('tokens') || {};
        const token = tokens[data.phone];
        if (token) {
          const resp = await userServices.loginLatest({
            phone: data.phone,
            token
          });
          if (resp.success) {
            onLoginSuccess(resp.data.access_token);
            return;
          }
        }
      } catch {}

      const { success, response } = await checkPhoneExist(data.phone);
      if (success) {
        response.data ? setStep(Step.password) : sendOtp(data);
        setValue('password', '');
      } else {
        toast.error(response.error.message);
      }
    } else if (step === Step.otp || step === Step.otp_forgot_password) {
      onVerify(data);
    } else if (step === Step.password) {
      onLogin(data);
    } else if (step === Step.forgot_password) {
      onForgotPassword(data);
      setIsUpdatePassword(true);
    } else if (step === Step.update_password) {
      onUpdatePassword(data);
    }
  };

  const getHotline = async phone => {
    const resp = await jobServices.getHotline({ phone });
    if (resp.success) {
      setHotline(resp.data.hotline);
    }
  };

  const checkPhoneExist = async phone => {
    const resp = await userServices.checkPhoneExist({ phone });
    return {
      success: resp.success,
      response: resp
    };
  };

  const onLogin = async data => {
    setLoading(true);
    const captcha = await refCaptcha.current.execute();
    const resp = await userServices.login({
      phone: data.phone,
      password: data.password,
      captcha: captcha
    });

    if (resp.success) {
      onLoginSuccess(resp.data.access_token);
    } else {
      toast.error(resp.error.message);
    }
    setLoading(false);
  };

  const onForgotPassword = async data => {
    setLoading(true);
    const captcha = await refCaptcha.current.execute();
    const resp = await userServices.forgotPasswordValid({
      turnstile: '',
      phone: data.phone
    });

    const tokens = storage.getCache('tokens') || {};
    const token = tokens[data.phone];

    if (resp.success) {
      if (token) {
        setStep(Step.update_password);
      } else {
        const respOtp = await otpServices.send({
          captcha,
          phone: data.phone,
          is_register: false
        });
        if (respOtp.success) {
          toast.success(respOtp.data.message);
        } else {
          toast.error(respOtp.error.message);
        }
        setValue('otp', '');
        resetCounter(60);
        setStep(Step.otp_forgot_password);
      }
    } else {
      reset(data);
      setError('phone', { type: 'custom', message: resp.error.message });
    }
    setLoading(false);
  };

  const onUpdatePassword = async data => {
    const tokens = storage.getCache('tokens') || {};
    const token = tokens[data.phone];
    if (token) {
      const resp = await userServices.changePasswordToken({
        user_phone: data.phone,
        password: data.password,
        token: token
      });

      if (resp.success) {
        toast.success('Cập nhật mật khẩu thành công');
        setStep(Step.phone);
      } else {
        toast.error(resp.error.message);
      }
    } else {
      const resp = await userServices.resetPassword({
        phone: data.phone,
        password: data.password,
        otp: dataOtp.otp,
        otp_verify: dataOtp.otp_verify
      });

      if (resp.success) {
        toast.success('Cập nhật mật khẩu thành công');
        setStep(Step.phone);
      } else {
        toast.error(resp.error.message);
      }
    }
  };

  const sendOtp = async data => {
    setLoading(true);
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({
      captcha,
      phone: data.phone,
      is_register: true
    });
    if (res.success) {
      toast.success(res.data.message);
    } else {
      toast.error(res.error.message);
    }
    setStep(Step.otp);
    setValue('otp', '');
    resetCounter(60);
    setLoading(false);
  };

  const reSendOTP = async () => {
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({
      captcha,
      phone: getValues('phone'),
      is_register: step === Step.otp ? true : false
    });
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
      if (isUpdatePassword) {
        setStep(Step.update_password);
      } else {
        await loginByOtp(data, resp.data.otp_verify);
      }
      setDataOtp({ ...resp.data, otp, phone });
    } else {
      setError('otp', { type: 'custom', message: resp.error.message });
    }

    setLoading(false);
  };

  const loginByOtp = async (data, otpVerify) => {
    const { phone, otp } = data;

    const captcha = await refCaptcha.current.execute();

    const resp = await userServices.register({
      captcha,
      phone,
      password: '',
      otp,
      otp_verify: otpVerify,
      is_candidate: false,
      is_reader: true
    });
    if (resp.success) {
      onLoginSuccess(resp.data.access_token);
      dataLayer.push({
        event: 'sign_up',
        user_id: resp.data.id ?? null,
        user_role: 'jobseeker',
        method: 'phone',
        customer_type: 'new',
        email: null,
        page_platform: 'Web'
      });
    } else {
      toast.error(resp.error.message);
    }
  };

  const onCloseWithAnimation = () => {
    if (popupRef.current?.onCloseWithAnimation) {
      popupRef.current.onCloseWithAnimation();
    } else {
      onClose();
    }
  };

  const onLoginSuccess = token => {
    storage.setCache(Constant.storageKey.token, token);
    getSelf();
    getJobSeeker();
    getLoginInfo();
    getUnreadInboxesAuthorized();
    trackingContact(
      detail.id,
      detail.user_id,
      Constant.tracking_contact_type.login
    );
    toast.success('Đăng nhập thành công');
    onCloseWithAnimation();
  };

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });

      dataLayer.push({
        event: 'login',
        user_id: resp?.data?.id ?? null,
        customer_type: 'returning',
        method: 'phone',
        email: resp?.data?.email ?? null,
        user_role: '',
        page_platform: 'Web'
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

  const getLoginInfo = async () => {
    const resp = await userServices.getLoginInfo();
    if (resp.success) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();

    if (resp.success) {
      dispatchUnreadInbox(resp.data.total_unreads);
      actionUpdateInbox(resp.data);
      dispatchSetInboxes(resp.data);
    }
  };
  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };
  const actionUpdateInbox = items => {
    const { candidate, common } = items;
    const hasNew = common?.has_new || candidate?.has_new || false;
    dispatch({
      type: userAction.SET_HAS_NEW_INBOX,
      payload: { hasNewInbox: hasNew }
    });
  };
  const dispatchSetInboxes = data => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
  };

  const loginSocial = async provider => {
    const returnUrl = encodeURIComponent(window.location.href);
    router.push(
      `${MBNUrl}/login-social?returnUrl=${returnUrl}&siteId=3&provider=${provider}`
    );
  };

  const formatPhone = phone => {
    if (!phone) return '';
    const phoneStr = phone.toString().replace(/\D/g, '');
    const last3 = phoneStr.slice(-3);
    return `+xxx xxxx ${last3}`;
  };

  const handleCallHotline = () => {
    if (!isMobile) return;
    window.location.href = `tel:${hotline}`;
  };

  const renderPhone = () => (
    <PhoneWrapper>
      <LoginByGoogle onClick={() => loginSocial('google')}>
        <img src="/images/login/google.svg" alt="" width={24} height={24} />
        <span>Đăng nhập với Google</span>
      </LoginByGoogle>
      <AnotherLogin>
        <hr />
        <span>Hoặc</span>
        <hr />
      </AnotherLogin>
      <PhoneStep>
        <InputPhoneItem
          {...{
            register,
            getValues,
            setValue,
            setFocus,
            errors,
            autoFill: false,
            trigger
          }}
          placeholder="Nhập số điện thoại để tiếp tục"
        />
        <Button type="submit" disabled={loading}>
          Tiếp tục
        </Button>
      </PhoneStep>
    </PhoneWrapper>
  );

  const renderOtp = () => (
    <>
      <PhoneInfo>
        Mã OTP gồm 6 số đã được gửi đến{' '}
        <HighlightPhone>{formatPhone(getValues('phone'))}</HighlightPhone> qua
        zalo, sms hoặc cuộc gọi thoại
      </PhoneInfo>

      <OtpWrapper>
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
          {counter > 0 && <span> Gửi lại mã sau {counter} giây</span>}{' '}
        </span>
        {counter === 0 && (
          <button
            type="button"
            onClick={e => {
              reSendOTP();
            }}
          >
            Gửi lại mã
          </button>
        )}
      </OTPCountdown>

      <OTPButtons>
        <Button type="submit" disabled={loading} isVerify>
          Xác thực
        </Button>
        <BackButton onClick={() => setStep(Step.phone)}>Quay lại</BackButton>
      </OTPButtons>

      {hotline && (
        <HotlineWrapper>
          <img src="/icons/20/i-red.svg" width={20} height={20} />
          <HotlineContent>
            <p className="content">Bạn chưa nhận được OTP?</p>
            <p className="description">
              Gọi ngay đến hotline:{' '}
              <span onClick={handleCallHotline}>{hotline}</span> để nhận mã ngay
            </p>
          </HotlineContent>
        </HotlineWrapper>
      )}
    </>
  );

  const renderPassword = () => (
    <PasswordWrapper>
      <InputPasswordItem
        {...{
          register,
          getValues,
          setValue,
          setFocus,
          errors,
          autoFill: false,
          trigger,
          watch
        }}
      />

      <ForgotPasswordWrapper>
        <span
          onClick={() => {
            setStep(Step.forgot_password);
            setValue('password', '');
          }}
        >
          Quên mật khẩu?
        </span>
      </ForgotPasswordWrapper>
      <div style={{ marginTop: '24px' }}>
        <Button type="submit" disabled={loading}>
          <span>Đăng nhập</span>
        </Button>
        <BackButton
          onClick={() => {
            if (loading) return;
            setStep(Step.phone);
          }}
        >
          Quay lại
        </BackButton>
      </div>
    </PasswordWrapper>
  );

  const renderUpdatePassword = () => (
    <PasswordWrapper>
      <InputPasswordItem
        {...{
          register,
          getValues,
          setValue,
          setFocus,
          errors,
          autoFill: false,
          trigger,
          watch
        }}
      />

      <div style={{ marginTop: '24px' }}>
        <Button type="submit" disabled={loading}>
          <span>Cập nhật</span>
        </Button>
        <BackButton
          onClick={() => {
            if (loading) return;
            setStep(Step.phone);
            setIsUpdatePassword(false);
          }}
        >
          Đăng nhập bằng tài khoản khác
        </BackButton>
      </div>
    </PasswordWrapper>
  );

  const renderForgotPassword = () => (
    <PhoneStep>
      <InputPhoneItem
        {...{
          register,
          getValues,
          setValue,
          setFocus,
          errors,
          autoFill: false,
          trigger
        }}
      />
      <Button type="submit" disabled={loading}>
        <span>Tiếp tục</span>
      </Button>
      <BackButton
        onClick={() => {
          if (loading) return;
          setStep(Step.phone);
          setIsUpdatePassword(false);
        }}
        style={{ marginTop: 0 }}
      >
        Đăng nhập bằng tài khoản khác
      </BackButton>
    </PhoneStep>
  );

  const descriptions = {
    phone: 'Đăng nhập hoặc tạo tài khoản ngay để liên hệ với người đăng tin ',
    opt: '',
    password: `Nhập mật khẩu để đăng nhập tài khoản <b>${getValues(
      'phone'
    )}</b>`,
    forgot_password: 'Nhập số điện thoại để nhận mã OTP khôi phục mật khẩu.',
    update_password: 'Hãy đặt một mật khẩu mới mạnh và dễ nhớ cho bạn.'
  };

  const renderContent = () => (
    <LoginWrapper>
      <ContentWrapper>
        <Header>
          <ActionWrapper>
            <span>Xin chào bạn!</span>
            <img src="/icons/24/x-button.svg" alt="" onClick={onClose} />
          </ActionWrapper>
          <Title>{titles[step]}</Title>
          {descriptions[step] && (
            <SubTitle
              dangerouslySetInnerHTML={{ __html: descriptions[step] }}
            />
          )}
        </Header>

        <ContentForm>
          <Form onSubmit={handleSubmit(onSubmit)}>
            {step === Step.phone
              ? renderPhone()
              : step === Step.password
              ? renderPassword()
              : step === Step.forgot_password
              ? renderForgotPassword()
              : step === Step.update_password
              ? renderUpdatePassword()
              : renderOtp()}

            <GoogleRecaptcha ref={refCaptcha} />
          </Form>
        </ContentForm>
      </ContentWrapper>

      <FooterWrapper>
        {step === Step.otp && (
          <ContactInfo>
            <span>
              <a
                href={Resources.mbnPages.contact}
                onClick={e => {
                  e.preventDefault();
                  router.push(Resources.mbnPages.contact);
                  onClose();
                }}
              >
                Liên hệ ngay
              </a>
              &nbsp;với chúng tôi nếu bạn cần hỗ trợ.
            </span>
          </ContactInfo>
        )}
        <LogoWrapper>
          <img
            src="/logo/mbn.png"
            className="mbn"
            onClick={() => {
              redirectToMBN(MBNUrl, authorized, true);
            }}
            alt=""
          />
          <img src="/logo/vieclam.svg" className="vln" alt="" />
          <img
            src="/logo/mogi.png"
            className="mogi"
            onClick={() => {
              window.open('https://mogi.vn/');
            }}
            alt=""
          />
        </LogoWrapper>
      </FooterWrapper>
    </LoginWrapper>
  );

  return (
    <Popup
      open={open}
      onClose={onClose}
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      width="420px"
      height={isMobile ? '100%' : '650px'}
      pinMarginTop="66px"
      body={renderContent()}
      hasAnimation={isMobile}
      callbackRef={popupRef}
    />
  );
};

export default LoginModal;
