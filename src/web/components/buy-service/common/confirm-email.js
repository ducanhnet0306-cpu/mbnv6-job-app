import { Button, ButtonVariant } from '@/components/common/form';
import OTPInput from '@/components/common/otp-input';
import { OTPCountdown } from '@/components/common/otp-input/style';
import Popup, { PopupType } from '@/components/common/popup';
import { InputEmail } from '@/components/common/recruit-ai';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { useCountdown } from '@/hooks/use-countdown';
import { userServices } from '@/services';
import { device } from '@/styles/break-points';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';

const Content = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16.25px;
  width: 100%;
  padding: 16px;
  min-height: 236px;
  ${props => props.isOtp && `padding: 31.5px 24px;`}
  ${device.down.lg`
     padding: 16.25px 20px;
  `}
`;

const Description = styled.div`
  p,
  span {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }
  .email {
    color: #084ab9;
  }
  &.verify {
    margin-bottom: 15px;
  }
`;
const OTPContent = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const CountDownContent = styled.div`
  width: 100%;
  margin-top: 8px;
`;

const WrapperButton = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  gap: 16px;
  .cancel {
    background-color: var(--state-white);
    color: #027722;
  }
  .left {
    background-color: var(--state-white);
  }
  .right {
    background-color: #078959;
    &:hover {
      background-color: #078959;
      opacity: 0.9;
    }
  }
`;

const INPUT_STEP = {
  email: 'email',
  verify: 'verify'
};

const ItemEmail = {
  id: 1,
  label: 'Email',
  input_type: 'email',
  is_required: false,
  name: 'email',
  max_length: '150',
  is_max_length: true
};

const FormId = 'verify-email';

const ConfirmEmail = ({ open, onClose, email = '' }) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();
  const [step, setStep] = useState(INPUT_STEP.email);
  const { counter, resetCounter } = useCountdown(0);
  const [isDisable, setIsDisable] = useState(false);

  const getValue = field => getValues(field);

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    getValues,
    control,
    trigger,
    formState: { errors },
    watch,
    setError,
    reset
  } = useForm({
    mode: 'onBlur',
    defaultValues: { email: email, otp: '' }
  });

  const onSubmit = async values => {
    setIsDisable(true);
    if (step == INPUT_STEP.email) {
      await sendOtp();
      setStep(INPUT_STEP.verify);
      resetCounter(60);
    } else {
      const resp = await verifyOtp();
      if (resp.success) {
        toast.success('Bổ sung thông tin email thành công');
        getSelf();
        onClose(true);
      } else {
        setError('otp', { type: 'custom', message: resp.error.message });
      }
    }
    setIsDisable(false);
  };

  const sendOtp = async () => {
    return userServices.emailSend({
      email: getValue('email'),
      is_service_free: true,
      site_id: 1
    });
  };

  const handleSendOtp = async () => {
    const resp = await sendOtp();
    if (resp.success) {
      resetCounter(60);
      toast.success(
        <div dangerouslySetInnerHTML={{ __html: resp.data.message }}></div>,
        {
          autoClose: 20000
        }
      );
    } else {
      reset({ otp: getValue('otp') });
    }
  };

  const verifyOtp = async () => {
    return userServices.emailVerifySelf({
      email: getValue('email'),
      otp: getValue('otp')
    });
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
  return (
    <>
      <Popup
        open={open}
        onClose={() => onClose()}
        scrollBody={false}
        type={isMobile ? PopupType.pinBottom : PopupType.center}
        width="400px"
        height={isMobile ? '561px' : 'auto'}
        closeWhenClickOutside={false}
        headerConfig={{
          title: 'Bổ sung thông tin Email'
        }}
        body={
          <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            id={FormId}
          >
            <Content>
              {step === INPUT_STEP.email ? (
                <>
                  <Description>
                    <span>
                      Bạn cần bổ sung thông tin email để có thể tiếp tục đăng
                      tin miễn phí.
                    </span>
                  </Description>
                  <InputEmail
                    item={ItemEmail}
                    errors={errors}
                    setValue={setValue}
                    getValues={getValues}
                    clearErrors={clearErrors}
                    register={register}
                    control={control}
                    watch={watch}
                    setError={setError}
                    setVerified={() => {}}
                    trigger={trigger}
                  />
                </>
              ) : (
                <>
                  <OTPContent>
                    <Description className="verify">
                      <p>Mã xác thực sẽ được gửi tới địa chỉ email</p>
                      <p>
                        <span className="email">{getValue('email')}</span> của
                        bạn vui lòng truy cập email để lấy mã xác thực.
                      </p>
                    </Description>
                    <OTPInput
                      length={6}
                      onChange={v => setValue('otp', v)}
                      error={errors?.otp?.message}
                      register={register('otp', {
                        required: 'Bạn chưa nhập mã xác thực OTP.',
                        validate: value =>
                          value.length == 6 ||
                          'Mã xác thực OTP phải đủ 6 chữ số.'
                      })}
                    />
                    <CountDownContent>
                      <OTPCountdown>
                        <p>Không nhận được mã?&nbsp;</p>
                        {counter > 0 ? (
                          <span>Gửi lại ({counter})</span>
                        ) : (
                          <button type="button" onClick={handleSendOtp}>
                            Gửi lại mã
                          </button>
                        )}
                      </OTPCountdown>
                    </CountDownContent>
                  </OTPContent>
                </>
              )}
            </Content>
          </form>
        }
        footer={
          <WrapperButton>
            <Button
              className="left"
              variant={ButtonVariant.outlineGreen}
              onClick={() => onClose()}
            >
              Thoát
            </Button>
            <Button
              form={FormId}
              className="right"
              type="submit"
              variant={ButtonVariant.solidBlue}
              disabled={isDisable}
            >
              Tiếp tục
            </Button>
          </WrapperButton>
        }
        footerStyle={{ border: 'none', padding: '16px' }}
      />
    </>
  );
};

export default ConfirmEmail;
