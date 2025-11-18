import {
  SocialLoginGoogle,
  SocialLoginYahoo,
  SocialLoginZalo
} from 'components/account/style';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { Button, ButtonVariant } from '../form';
import { signIn } from 'next-auth/react';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import { toast } from 'react-toastify';
import { STEP } from '.';
import { AccountOtp } from './common/otp';
import { otpServices, userServices } from '@/services';
import { useRouter } from 'next/router';
import {
  FooterWrapper,
  InputPasswordItem,
  InputPhoneItem,
  LoginHeader,
  LogoWrapper,
  ModalHeader,
  StepWrapper
} from './style';
import { device } from '@/styles/break-points';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { MBNUrl } from '@/resources';
import { useAppContext } from '@/context';

const LoginContent = styled.form`
  display: flex;
  flex-direction: column;
`;

const ForgotPasswordWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  > span {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
    cursor: pointer;
  }
  margin-top: 8px;
`;

const InputGroupItem = styled.div`
  position: relative;
  margin-top: 24px;
`;

const AnotherLogin = styled.div`
  margin: 24px 34px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  line-height: 16px;
  color: #64646d;
  hr {
    flex-grow: 1;
    border-top: 1px solid #64646d;
    border-bottom: none;
  }
  span {
    padding: 0 16px;
  }
`;

const LoginSocial = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 12px;

  > div {
    width: 32px !important;
    height: 32px !important;
  }
`;

const FormBottom = styled.div`
  display: flex;
  clear: both;
  flex-direction: row;
  gap: 4px;
  justify-content: center;
  align-items: center;
  color: var(--cement-darkest);
  margin-top: 16px;
  font-size: 12px;
  line-height: 18px;
  span {
    color: #0671ca;
    cursor: pointer;
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 30px white inset !important;
  }

  ${device.down.lg`
    height: 100%;
    align-items: center;
    justify-content: space-between;
  `}
`;

const ContentHeader = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const steps = { phone: 'phone', otp: 'otp', success: 'success' };
const fields = {
  phone: 'phone',
  password: 'password',
  captcha: 'captcha',
  is_2fa_sms: 'is_2fa_sms',
  is_2fa_app: 'is_2fa_app',
  mac: 'mac',
  apiError: 'apiError'
};

const StepLogin = ({ onClose, onResolved, onSetStep, parentStep }) => {
  const [step, setStep] = useState(steps.phone);
  const [autoFill, setAutoFill] = useState(false);

  const {
    register,
    reset,
    getValues,
    setValue,
    setFocus,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting }
  } = useForm({ mode: 'onBlur' });
  const router = useRouter();
  const refCaptcha = useRef();
  const {
    state: {
      user: { authorized },
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    let timer = setInterval(() => {
      const autofillInputs = document.querySelectorAll(
        '#account-login input:-webkit-autofill'
      );
      const hasAutofill = autofillInputs?.length > 0;

      if (hasAutofill !== autoFill) {
        setAutoFill(hasAutofill);
      }

      autofillInputs.forEach(input => {
        const name = input.name; // 'phone', 'password', etc.
        const domValue = input.value;

        // Lấy giá trị hiện tại từ React form state
        const currentValue = getValues(name); // hoặc fields[name]?.value

        // Nếu DOM có value nhưng state rỗng → sync
        if (domValue && !currentValue) {
          setValue(name, domValue, {
            shouldValidate: true,
            shouldDirty: true
          });
        }
      });
    }, 200);
    if (!isMobile) {
      setFocus(fields.phone);
    }
    return () => {
      clearInterval(timer);
    };
  }, [autoFill]);

  useEffect(() => {
    if (!isMobile) {
      setFocus(fields.phone);
    }
  }, [parentStep]);

  const getPhone = () => getValues(fields.phone);

  const sendOtp = async () => {
    const captcha = await refCaptcha.current.execute();
    return otpServices.send({
      captcha: captcha,
      phone: getPhone(),
      is_register: false
    });
  };

  const onSubmitHandler = async data => {
    const captcha = await refCaptcha.current.execute();
    const resp = await userServices.login({
      phone: data.phone,
      password: data.password,
      captcha: captcha
    });

    if (resp.success) {
      const { access_token, is_2fa_app, is_2fa_sms, message, mac } = resp.data;
      // normal
      if (access_token) {
        setStep(steps.success);
        toast.success(message || 'Đăng nhập thành công');
        onResolved(access_token, data.phone);
      }
      // 2fa : otp by google authenticate
      else if (is_2fa_app) {
        setValue(fields.is_2fa_app, is_2fa_app);
        setValue(fields.mac, mac);
        setStep(steps.otp);
        onClose();
      }
      // 2fa : otp by sms
      else if (is_2fa_sms) {
        setValue(fields.is_2fa_sms, is_2fa_sms);
        setValue(fields.mac, mac);
        await sendOtp();
        setStep(steps.otp);
        onClose();
      }
    } else {
      reset(data);
      toast.error(resp.error.message);
    }
  };

  const handleLoginOtp = async data => {
    const phone = getPhone();

    const resp = await userServices.loginOtp({
      otp: data.otp,
      phone: phone,
      is_2fa_app: !!getValues(fields.is_2fa_app),
      is_2fa_sms: !!getValues(fields.is_2fa_sms),
      mac: getValues(fields.mac)
    });

    if (resp.success) {
      setStep(steps.success);

      const { access_token } = resp.response;
      if (access_token) {
        onResolved(access_token, phone);
      }
    }
    return resp;
  };

  const loginSocial = async provider => {
    // Xử lý trường hợp page không phải là Muaban
    const sessionObject = {
      site_id: router.query.siteId,
      returnUrl: router.query.returnUrl
    };
    sessionStorage.setItem('sessionLogin', JSON.stringify(sessionObject));

    signIn(provider);
  };

  return (
    <Container id="account-login">
      <ContentHeader>
        <ModalHeader label={'Đăng nhập tài khoản'} onClose={onClose} />
        <StepWrapper>
          <LoginHeader>
            <span className="title">Xin chào bạn!</span>
            <span className="subtitle">Đăng nhập tài khoản</span>
            <img
              src="/icons/24/x-button.svg"
              alt=""
              width={24}
              height={24}
              onClick={onClose}
            />
          </LoginHeader>
          {step === steps.phone && (
            <LoginContent onSubmit={handleSubmit(onSubmitHandler)}>
              <InputPhoneItem
                {...{
                  register,
                  getValues,
                  setValue,
                  setFocus,
                  errors,
                  autoFill,
                  trigger
                }}
              />
              <InputPasswordItem
                {...{
                  register,
                  getValues,
                  setValue,
                  errors,
                  autoFill,
                  trigger
                }}
              />

              <ForgotPasswordWrapper>
                <span onClick={() => onSetStep(STEP.FORGOT_PASSWORD)}>
                  Quên mật khẩu?
                </span>
              </ForgotPasswordWrapper>

              <InputGroupItem>
                <Button
                  type="submit"
                  variant={ButtonVariant.solidBlue}
                  spinner={isSubmitting}
                >
                  <span>Đăng nhập</span>
                </Button>
                <input
                  {...register(fields.is_2fa_sms)}
                  type="hidden"
                  name={fields.is_2fa_sms}
                />
                <input
                  {...register(fields.is_2fa_app)}
                  type="hidden"
                  name={fields.is_2fa_app}
                />
                <input
                  {...register(fields.mac)}
                  type="hidden"
                  name={fields.mac}
                />
              </InputGroupItem>

              <AnotherLogin>
                <hr />
                <span>Đăng nhập nhanh bằng</span>
                <hr />
              </AnotherLogin>
              <LoginSocial>
                <SocialLoginGoogle onClick={() => loginSocial('google')} />
                <SocialLoginZalo onClick={() => loginSocial('zalo')} />
                <SocialLoginYahoo onClick={() => loginSocial('yahoo')} />
              </LoginSocial>
              <FormBottom>
                Bạn chưa có tài khoản?{' '}
                <span onClick={() => onSetStep(STEP.REGISTER)}>
                  Đăng ký ngay
                </span>
              </FormBottom>
            </LoginContent>
          )}

          {step == steps.otp ? (
            <AccountOtp
              phone={getPhone()}
              sendOtp={sendOtp}
              submitOtp={handleLoginOtp}
            />
          ) : null}

          <ReCaptcha ref={refCaptcha} />
        </StepWrapper>
      </ContentHeader>
      <FooterWrapper>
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
    </Container>
  );
};

export default StepLogin;
