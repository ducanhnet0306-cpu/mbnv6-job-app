import styled from 'styled-components';
import ReCaptcha from '@/components/common/captcha/google-recaptcha';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { otpServices, userServices } from '@/services';
import { toast } from 'react-toastify';
import {
  ContactInfo,
  FooterWrapper,
  InputCheckboxItem,
  InputPasswordItem,
  InputPhoneItem,
  LoginHeader,
  LogoWrapper,
  ModalHeader,
  StepWrapper
} from './style';
import Link from 'next/link';
import { Button } from '../form';
import { STEP } from '.';
import {
  SocialLoginGoogle,
  SocialLoginYahoo,
  SocialLoginZalo
} from '@/components/account/style';
import { AccountOtp } from './common/otp';
import { device } from '@/styles/break-points';
import { MBNUrl, Resources } from '@/resources';
import { useAppContext } from '@/context';
import { useRouter, useSearchParams } from 'next/navigation';

const AccountRegisterLegal = styled.div`
  display: flex;
  gap: 4px;
  font-size: 12px;
  margin-top: 18px;
  color: #79767d;

  a {
    color: #0671ca;
  }
`;

const CheckBoxPolicy = styled.input`
  background-color: var(--state-white);
  border: 1px solid var(--cement-light);
  appearance: none;
  margin: 2px 0px 0px 0px;
  padding: 0;
  outline: none !important;
  border-radius: 4px;
  cursor: pointer;
  &:hover {
    border-color: #043c9a;
  }
  &:checked {
    background: url('/icons/checkbox-icon-active.svg') center center no-repeat;
  }
  &:disabled {
    border-color: var(--cement-light);
    background-color: var(--cement-lighter) !important;
    cursor: not-allowed;
  }
  width: 18px;
  height: 18px;
  min-width: 18px;
  min-height: 18px;
`;

const InputGroupItem = styled.div`
  position: relative;
  margin-top: 24px;
`;

const LoginContent = styled.form`
  display: flex;
  flex-direction: column;
`;

const AnotherRegister = styled.div`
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

const LabelError = styled.span`
  color: var(--state-negative);
  font-size: 12px;
  line-height: 16px;
  display: flex;
  align-items: center;
  padding: 5px 0 5px 24px;
  ${props => (props.floatLeft ? 'float: left;' : '')}
  &:empty {
    display: none;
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

const blogConst = {
  policy: 'https://muaban.net/wiki/dieu-khoan-su-dung-muabannet/',
  secure: 'https://muaban.net/wiki/chinh-sach-bao-mat-muabannet/'
};

const steps = {
  phone: 'phone',
  otp: 'otp',
  success: 'success'
};

const fields = {
  phone: 'phone',
  password: 'password',
  accepted: 'accepted',
  captcha: 'captcha',
  role: 'role'
};

const titles = {
  phone: 'Đăng ký tài khoản',
  otp: 'Xác thực số điện thoại',
  success: ''
};

const validationsAccepted = {
  required:
    'Bạn cần đồng ý với quy định của Muaban.net trước khi đăng ký tài khoản'
};

const validationsRole = {
  required: 'Bạn cần chọn vai trò của mình trước khi đăng ký tài khoản'
};

const roleOptions = [
  { id: 1, name: 'Nhà tuyển dụng', userRole: 'recruiter' },
  { id: 2, name: 'Người tìm việc', userRole: 'jobseeker' }
];

const StepRegister = ({ onClose, onResolved, onSetStep, parentStep }) => {
  const [step, setStep] = useState(steps.phone);
  const [autoFill, setAutoFill] = useState(false);
  const [dataOtp, setDataOtp] = useState({ otp: '' });

  const refReCaptcha = useRef();
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get('phone');
  const verifyHash = searchParams.get('verifyHash');
  const {
    state: {
      user: { authorized },
      common: { isMobile }
    }
  } = useAppContext();

  const {
    register,
    getValues,
    setValue,
    setFocus,
    handleSubmit,
    trigger,
    setError,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({ mode: 'onSubmit' });

  useEffect(() => {
    setValue(fields.accepted, true);
    let timer = setInterval(() => {
      const autofillInputs = document.querySelectorAll(
        '#account-register input:-webkit-autofill'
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
      if (timer) clearInterval(timer);
    };
  }, [autoFill]);

  useEffect(() => {
    if (!isMobile) {
      setFocus(fields.phone);
    }
  }, [parentStep]);

  useEffect(() => {
    if (phone) {
      setValue(fields.phone, phone);
    }
  }, [phone]);

  useEffect(() => {
    if (dataOtp.otp != '') {
      onOtpResolvedHandler();
    }
  }, [dataOtp]);

  const getPhone = () => getValues(fields.phone);

  const getCaptcha = async () => {
    return await refReCaptcha.current.execute();
  };

  const sendOtp = async () => {
    const captcha = await getCaptcha();

    return otpServices.send({
      captcha,
      phone: getPhone(),
      is_register: true
    });
  };

  const verifyOtp = async data => {
    const captcha = await getCaptcha();
    return otpServices.verify({
      captcha,
      phone: getPhone(),
      otp: data.otp
    });
  };

  const handlePhoneSubmit = async () => {
    const { success, response } = await checkPhoneExist(getPhone());
    if (success) {
      if (response?.data) {
        setError(fields.phone, {
          type: 'custom',
          message:
            'Số điện thoại này đã được đăng ký. Vui lòng sử dụng số điên thoại khác'
        });
      } else {
        const resp = await sendOtp();
        if (resp.success) {
          toast.success(resp.data.message);
          setStep(steps.otp);
        } else {
          setStep(steps.otp);
          toast.error(resp.error.message);
        }
      }
    } else {
      toast.error(response.error.message);
    }
  };

  const checkPhoneExist = async phone => {
    const resp = await userServices.checkPhoneExist({ phone });
    return {
      success: resp.success,
      response: resp
    };
  };

  const getUserRole = roleId => {
    const findRole = roleOptions.find(r => r.id == roleId);
    if (findRole) {
      return findRole.userRole;
    } else {
      return null;
    }
  };

  const onOtpResolvedHandler = async () => {
    const captcha = await getCaptcha();
    const phone = getPhone();

    const p = {
      captcha: captcha,
      phone: phone,
      password: getValues(fields.password),
      otp: dataOtp.otp,
      otp_verify: dataOtp.otp_verify,
      verify_hash: verifyHash,
      role_id: getValues(fields.role)
    };

    const resp = await userServices.register(p);

    if (resp.success) {
      const { access_token, message } = resp.data;
      dataLayer.push({
        event: 'sign_up',
        user_id: resp.data.id ?? null,
        user_role: getUserRole(getValues(fields.role)),
        method: 'phone',
        customer_type: 'new',
        email: null,
        page_platform: 'Web'
      });
      setStep(steps.success);
      toast.success(message || 'Đăng ký tài khoản thành công');
      onResolved(access_token, phone);
    } else {
      toast.error(resp.error.message);
    }
  };

  const loginSocial = async provider => {
    const returnUrl = encodeURIComponent(window.location.href);
    router.push(
      `${MBNUrl}/login-social?returnUrl=${returnUrl}&siteId=3&provider=${provider}`
    );
  };

  return (
    <Container id="account-register">
      <ContentHeader>
        <ModalHeader label={titles[step]} onClose={onClose} />
        <StepWrapper>
          <LoginHeader>
            <span className="title">Xin chào bạn!</span>
            <span className="subtitle">{titles[step]}</span>
            <img
              src="/icons/24/x-button.svg"
              alt=""
              width={24}
              height={24}
              onClick={onClose}
            />
          </LoginHeader>
          {step == steps.phone && (
            <LoginContent onSubmit={handleSubmit(handlePhoneSubmit)}>
              <InputCheckboxItem
                {...{
                  register,
                  getValues,
                  setValue,
                  errors
                }}
                roleOptions={roleOptions}
                fieldName={fields.role}
                label="Bạn là:"
                validation={validationsRole}
              />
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
              <InputPasswordItem
                {...{
                  register,
                  getValues,
                  setValue,
                  errors,
                  autoFill: false,
                  trigger,
                  watch
                }}
              />

              <AccountRegisterLegal>
                <CheckBoxPolicy
                  {...register(fields.accepted, validationsAccepted)}
                  defaultChecked={false}
                  type="checkbox"
                  name={fields.accepted}
                  id={fields.accepted}
                />
                <div>
                  <label htmlFor={fields.accepted}>
                    Bạn đã đọc và đồng ý với&nbsp;
                    <Link href={blogConst.policy} target="_blank">
                      điều khoản sử dụng
                    </Link>{' '}
                    và{' '}
                    <Link href={blogConst.secure} target="_blank">
                      chính sách bảo mật
                    </Link>
                    &nbsp;của chúng tôi.
                  </label>
                </div>
              </AccountRegisterLegal>

              {errors.accepted && (
                <LabelError left="23px">{errors.accepted.message}</LabelError>
              )}

              <InputGroupItem>
                <Button
                  type="submit"
                  variant={'solidBlue'}
                  spinner={isSubmitting}
                >
                  <span>Đăng ký</span>
                </Button>
              </InputGroupItem>

              <AnotherRegister>
                <hr />
                <span>Đăng ký nhanh bằng</span>
                <hr />
              </AnotherRegister>
              <LoginSocial>
                <SocialLoginGoogle onClick={() => loginSocial('google')} />
                <SocialLoginZalo onClick={() => loginSocial('zalo')} />
                <SocialLoginYahoo onClick={() => loginSocial('yahoo')} />
              </LoginSocial>
              <FormBottom>
                Bạn đã có tài khoản?{' '}
                <span onClick={() => onSetStep(STEP.LOGIN)}>
                  Đăng nhập ngay
                </span>
              </FormBottom>
            </LoginContent>
          )}

          {step == steps.otp ? (
            <AccountOtp
              phone={getPhone()}
              sendOtp={sendOtp}
              submitOtp={verifyOtp}
              onResolved={setDataOtp}
              onCancel={() => setStep(steps.phone)}
              cancel="Quay lại"
            />
          ) : null}

          <ReCaptcha ref={refReCaptcha} />
        </StepWrapper>
      </ContentHeader>

      <FooterWrapper>
        {step === steps.otp && (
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

export default StepRegister;
