import { useState, useRef, useEffect } from 'react';
import { Resources } from '@/resources';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import { PageLoader } from '@/components/common';
import styled from 'styled-components';
import { otpServices, userServices } from '@/services';
import ReCaptcha from '@/components/common/captcha/google-recaptcha';
import OTPInput from '@/components/common/otp-input';
import { useForm } from 'react-hook-form';
import { useCountdown } from '@/hooks/use-countdown';
import { Button } from '@/components/common/form';
import { device } from '@/styles/break-points';

const PageLoadingWrapper = styled.ul``;

const Content = styled.div`
  display: flex;
  justify-content: center;
  margin: 0 auto;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 24px 0;
  background-color: #fff;
  border-radius: 8px;
  width: 500px;
  padding: 16px;

  max-width: 750px;

  .notice-otp {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    text-align: left;
    margin-top: 16px;
    color: #212325;
    .special {
      color: var(--default);
    }
  }

  ${device.down.lg`
    width: 100%;
    max-width: unset;
    border-radius: 0;
  `}
`;

const OTPCountdown = styled.div`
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

// Không dùng state để lưu vì captcha chỉ nhận state đầu tiên, setState không có tác dụng.
let autoSent = true;

export const AddPhoneWithAutoSendOTP = ({
  onCompleted,
  phonePosting,
  returnUrl
}) => {
  const [isShow, setIsShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isCaptchaReady, setIsCaptchaReady] = useState(false);

  const refCaptcha = useRef();

  const { counter, resetCounter } = useCountdown(0);

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const router = useRouter();

  useEffect(() => {
    autoSent = true;
  }, []);

  // Do khi vào page cần gọi sendOTP liền nên lúc gọi recapcha sẽ không chạy kịp
  // useEffect dưới dùng để đợi cho recapcha đã được chạy thì mới gọi sendOTP
  useEffect(() => {
    const interval = setInterval(() => {
      if (window?.grecaptcha) {
        window.grecaptcha.ready(() => {
          setIsCaptchaReady(true);
        });
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!phonePosting || !isCaptchaReady) return;
    sendOtp();
  }, [phonePosting, isCaptchaReady]);

  const sendOtp = async () => {
    const captcha = await refCaptcha.current.execute();
    if (captcha) {
      const resp = await otpServices.send({
        captcha: captcha,
        phone: phonePosting,
        is_register: true
      });
      if (resp.success) {
        resetCounter(60);
        setIsShow(true);
      } else {
        toast.error(resp.error.message);
        router.replace(
          returnUrl
            ? decodeURIComponent(returnUrl)
            : Resources.pages.postingFlow
        );
      }
    }
  };

  const reSendOTP = async () => {
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({
      captcha,
      phone: phonePosting,
      is_register: true
    });
    if (res.success) {
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
  };

  const verifyOtp = async data => {
    setSubmitting(true);

    try {
      const captcha = await refCaptcha.current.execute();
      const resp = await otpServices.verify({
        captcha: captcha,
        phone: phonePosting,
        otp: data.otp
      });
      if (resp.success) {
        await onAddPhone({ ...resp.data, otp: data.otp });
      } else {
        toast.error(resp.error?.message);
      }
    } catch (err) {
      console.error(err);
    }

    setSubmitting(false);
  };

  const onAddPhone = async data => {
    const resp = await userServices.addPhone({
      phone: phonePosting,
      otp: data.otp,
      otp_verify: data.otp_verify
    });

    if (resp.success) {
      toast.success(resp.data.message);
      onCompleted();
    } else {
      toast.error(resp.error.message);
      window.location.href = returnUrl
        ? decodeURIComponent(returnUrl)
        : Resources.pages.postingFlow;
    }
  };

  return (
    <>
      <ReCaptcha ref={refCaptcha} executeOnLoad />

      {isShow ? (
        <Content>
          <Form onSubmit={handleSubmit(verifyOtp)}>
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
              <span className="special">{phonePosting}</span>
            </p>
            <OTPCountdown>
              <p>Không nhận được mã?&nbsp;</p>
              {counter > 0 ? (
                <span>Gửi lại ({counter})</span>
              ) : (
                <button type="button" onClick={reSendOTP}>
                  Gửi lại
                </button>
              )}
            </OTPCountdown>

            <Button variant={'solidBlue'} type="submit" disabled={submitting}>
              Xác thực OTP
            </Button>
          </Form>
        </Content>
      ) : (
        <PageLoadingWrapper>
          <PageLoader />
        </PageLoadingWrapper>
      )}
    </>
  );
};
