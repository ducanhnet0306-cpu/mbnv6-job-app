import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { otpServices, userServices } from '@/services';
import ReCaptcha from '@/components/common/captcha/google-recaptcha';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { STEP } from '.';
import {
  ContactInfo,
  FooterWrapper,
  InputPasswordItem,
  InputPhoneItem,
  LoginHeader,
  LogoWrapper,
  ModalHeader,
  StepWrapper
} from './style';
import { Button, ButtonVariant } from '../form';
import { AccountOtp } from './common/otp';
import { storage } from '@/browser/storage';
import { device } from '@/styles/break-points';
import { MBNUrl, Resources } from '@/resources';

const InputGroupItem = styled.div`
  position: relative;
  margin-top: 24px;
`;

const ReturnLogin = styled.div`
  font-size: 14px;
  line-height: 21px;
  color: #0671ca;
  cursor: pointer;
  text-align: center;
  margin-top: 24px;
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

const SubTitle = styled.div`
  color: #000;
  font-size: 14px;
  line-height: 21px;

  ${device.down.lg`
    margin-top: 16px;
  `}
`;

const steps = { phone: 'phone', otp: 'otp', password: 'password' };
const fields = {
  phone: 'phone',
  captcha: 'captcha',
  otp: 'otp',
  otp_verify: 'otp_verify',
  password: 'password'
};

const titles = {
  phone: 'Quên mật khẩu',
  otp: 'Xác thực số điện thoại',
  password: 'Tạo mật khẩu mới',
  success: ''
};

const StepForgotPassword = ({ onClose, onSetNewStep, parentStep }) => {
  const [stepChild, setStepChild] = useState(steps.phone);
  const [dataOtp, setDataOtp] = useState({});
  const [autoFill, setAutoFill] = useState(false);
  const refReCaptcha = useRef();
  const {
    state: {
      user: { authorized, self },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const {
    register,
    reset,
    getValues,
    setValue,
    setFocus,
    setError,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting }
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    if (self?.id > 0 && authorized) {
      getSelf();
      onClose();
    }
  }, [self]);

  useEffect(() => {
    let timer = setInterval(() => {
      const autofillInputs = document.querySelectorAll(
        '#forgot-password input:-webkit-autofill'
      );
      const hasAutofill = autofillInputs.length > 0;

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

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
    }
  };

  const sendOtp = async () => {
    const captcha = await refReCaptcha.current.execute();
    return otpServices.send({
      captcha,
      phone: getPhone(),
      is_register: false
    });
  };

  const verifyOtp = async data => {
    const captcha = await refReCaptcha.current.execute();
    return await otpServices.verify({
      captcha,
      phone: getPhone(),
      otp: data.otp
    });
  };

  const verifyOtpResolved = async data => {
    setStepChild(steps.password);
    setDataOtp(data);
  };

  const handlePhoneSubmit = async data => {
    const resp = await userServices.forgotPasswordValid({
      turnstile: '',
      phone: data.phone
    });

    const tokens = storage.getCache('tokens') || {};
    const token = tokens[data.phone];

    if (resp.success) {
      if (token) {
        setStepChild(steps.password);
      } else {
        const respOtp = await sendOtp();
        if (respOtp.success) {
          toast.success(respOtp.data.message);
        } else {
          toast.error(respOtp.error.message);
        }
        setStepChild(steps.otp);
      }
    } else {
      reset(data);
      setError(fields.phone, { type: 'custom', message: resp.error.message });
    }
  };

  const onCompletedHandler = () => {
    toast.success('Cập nhật mật khẩu thành công.');
    onSetNewStep(STEP.LOGIN);
  };

  const handlePasswordSubmit = async data => {
    const tokens = storage.getCache('tokens') || {};
    const token = tokens[data.phone];

    if (token) {
      const resp = await userServices.changePasswordToken({
        user_phone: data.phone,
        password: data.password,
        token: token
      });

      if (resp.success) {
        onCompletedHandler();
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
        onCompletedHandler();
      } else {
        toast.error(resp.error.message);
      }
    }
  };

  const onBackLogin = () => {
    if (isSubmitting) return;
    onSetNewStep(STEP.LOGIN);
  };

  const descriptions = {
    phone: 'Nhập số điện thoại để nhận mã OTP khôi phục mật khẩu',
    opt: '',
    password: `Hãy đặt một mật khẩu mới mạnh và dễ nhớ cho bạn.`
  };

  return (
    <Container id="forgot-password">
      <ContentHeader>
        <ModalHeader label={titles[stepChild]} onClose={onClose} />
        <StepWrapper>
          <LoginHeader>
            <span className="title">Xin chào bạn!</span>
            <span className="subtitle">{titles[stepChild]}</span>
            <img
              src="/icons/24/x-button.svg"
              alt=""
              width={24}
              height={24}
              onClick={onClose}
            />
          </LoginHeader>
          {descriptions[stepChild] && (
            <SubTitle
              dangerouslySetInnerHTML={{ __html: descriptions[stepChild] }}
            />
          )}
          {stepChild === steps.phone ? (
            <form onSubmit={handleSubmit(handlePhoneSubmit)}>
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
              <InputGroupItem>
                <Button
                  type="submit"
                  variant={ButtonVariant.solidBlue}
                  spinner={isSubmitting}
                >
                  <span>Tiếp tục</span>
                </Button>
              </InputGroupItem>

              <ReturnLogin onClick={onBackLogin}>
                Đăng nhập bằng tài khoản khác
              </ReturnLogin>
            </form>
          ) : null}

          {stepChild === steps.otp ? (
            <AccountOtp
              phone={getPhone()}
              typeOtp={'sms'}
              sendOtp={sendOtp}
              submitOtp={verifyOtp}
              onResolved={verifyOtpResolved}
              onCancel={() => setStepChild(steps.phone)}
              cancel="Quay lại"
            />
          ) : null}

          {stepChild === steps.password ? (
            <form onSubmit={handleSubmit(handlePasswordSubmit)}>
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
              <InputGroupItem>
                <Button
                  type="submit"
                  variant={ButtonVariant.solidBlue}
                  spinner={isSubmitting}
                >
                  <span>Cập nhật</span>
                </Button>
              </InputGroupItem>
              <ReturnLogin onClick={onBackLogin}>
                Đăng nhập bằng tài khoản khác
              </ReturnLogin>
            </form>
          ) : null}

          <ReCaptcha ref={refReCaptcha} />
        </StepWrapper>
      </ContentHeader>
      <FooterWrapper>
        {stepChild === steps.otp && (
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
    </Container>
  );
};

export default StepForgotPassword;
