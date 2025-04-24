import React, { useEffect, useRef, useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import OTPInput from '../../otp-input';
import styled from 'styled-components';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import { useCountdown } from '@/hooks/use-countdown';
import { useForm } from 'react-hook-form';
import { Button, ButtonVariant } from '../../form';

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;
const BodyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
`;
const Title = styled.div`
  font-size: 14px;
  line-height: 150%;
  color: #000000;
  > span {
    color: #084ab9;
  }
`;
const OtpCountDown = styled.div`
  display: flex;
  gap: 8px;

  > p {
    font-size: 14px;
    line-height: 150%;
    color: #808089;
  }

  .count-down,
  .re-send {
    font-weight: 700;
    font-size: 14px;
    line-height: 150%;
  }

  .count-down {
    color: #808089;
  }

  .re-send {
    color: #084ab9;
    cursor: pointer;
  }
`;

let autoSent = true;

const OTPPopup = ({ onClose, email }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { otp: '' } });

  const [submitting, setSubmitting] = useState(false);
  const refCaptcha = useRef();
  const { counter, resetCounter } = useCountdown(0);

  useEffect(() => {
    autoSent = true;
  }, []);

  // Trigger auto send otp lần đầu tiên.
  const onResolvedOtp = captcha => {
    if (autoSent) {
      autoSent = false;
      sendOtp(captcha);
    }
  };

  const onSubmit = data => {
    verifyOtp(data);
  };

  const sendOtp = async captcha => {
    //   if (captcha) {
    //     const resp = await otpServices.send({
    //       captcha: captcha,
    //       phone: phonePosting,
    //       is_register: true
    //     });
    //     if (resp.success) {
    //       resetCounter(60);
    //     } else {
    //       toast.error(resp.error.message);
    //     }
    //   }
  };

  const reSendOTP = async () => {
    //   const captcha = await refCaptcha.current.execute();
    //   const res = await otpServices.send({
    //     captcha,
    //     phone: phonePosting,
    //     is_register: true
    //   });
    //   if (res.success) {
    //     resetCounter(60);
    //   } else {
    //     toast.error(res.error.message);
    //   }
  };

  const verifyOtp = async data => {
    //   setSubmitting(true);
    //   try {
    //     const captcha = await refCaptcha.current.execute();
    //     const resp = await otpServices.verify({
    //       captcha: captcha,
    //       phone: phonePosting,
    //       otp: data.otp
    //     });
    //     if (resp.success) {
    //       await onAddPhone({ ...resp.data, otp: data.otp });
    //     } else {
    //       toast.error(resp.error?.message);
    //     }
    //   } catch (err) {
    //     console.error(err);
    //   }
    //   setSubmitting(false);
  };

  return (
    <Popup
      open
      width="400px"
      onClose={onClose}
      closeWhenClickOutside={true}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="306px"
      footerStyle={{ border: 'none' }}
      headerConfig={{ title: 'Xác thực OTP' }}
      body={
        <BodyWrapper>
          <ReCaptcha
            ref={refCaptcha}
            executeOnLoad
            onResolved={onResolvedOtp}
          />
          <Title>
            Mã OTP đã gửi đến email: <span>{email}</span>
          </Title>
          <form id="otp" onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <OTPInput
              onChange={v => setValue('otp', v)}
              value={getValues('otp')}
              error={errors?.otp?.message}
              register={register('otp', {
                required: 'Thiếu mã OTP',
                validate: value => value.length == 6 || 'OTP phải đủ 6 số'
              })}
            />
          </form>

          <OtpCountDown>
            <p>Không nhận được mã?</p>
            {counter > 0 ? (
              <span className="count-down">Gửi lại ({counter})</span>
            ) : (
              <span className="re-send" onClick={reSendOTP}>
                Gửi lại
              </span>
            )}
          </OtpCountDown>
        </BodyWrapper>
      }
      footer={
        <Button
          type="submit"
          variant={ButtonVariant.solidBlue}
          style={{ width: '100%' }}
          form="otp"
          disabled={submitting}
        >
          Bật tính năng
        </Button>
      }
    />
  );
};

export default OTPPopup;
