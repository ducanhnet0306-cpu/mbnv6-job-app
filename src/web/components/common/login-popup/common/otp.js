import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/form';
import { toast } from 'react-toastify';
import OTPInput from './otp-input';
import { OtpCountdown } from '../../otp-countdown';
import { useEffect, useRef, useState } from 'react';
import { useAppContext } from '@/context';
import { jobServices } from '@/services';
import { device } from '@/styles/break-points';

const AccountOtpContainer = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 14px;

  form {
    display: flex;
    flex-direction: column;
    padding-top: 20px;
    gap: 12px;
  }

  a {
    color: var(--rug-light);
  }
`;

const AccountOtpDescription = styled.div`
  > span {
    font-size: 14px;
    line-height: 24px;
  }
`;

const HighlightPhone = styled.span`
  font-size: 14px;
  line-height: 24px;
  color: #078959;
`;

const StyledCountdown = styled.div``;

const ButtonCancel = styled.div`
  margin-top: 12px;
  width: 100%;
  text-align: center;
  font-size: 14px;
  line-height: 21px;
  color: #0671ca;
  cursor: pointer;
`;

const HotlineWrapper = styled.div`
  display: flex;
  gap: 8px;
  padding: 12px 8px;
  border-radius: 8px;
  background: #fff8f6;
  align-items: flex-start;

  > img {
    margin: 2px 0;
  }
`;

const HotlineContent = styled.div`
  display: flex;
  flex-direction: column;

  .content {
    color: #000;
    font-size: 14px;
    font-weight: 600;
    line-height: 24px;
  }

  .description {
    color: #000;
    font-size: 13px;
    line-height: 20px;

    > span {
      color: #000;
      font-size: 13px;
      line-height: 20px;

      ${device.down.lg`
        color: #0671CA;
      `}
    }
  }
`;

const fieldNames = {
  otp: 'otp'
};

const PhoneDescription = ({ phone }) => {
  const formatPhone = phone => {
    if (!phone) return '';
    const phoneStr = phone.toString().replace(/\D/g, '');
    const last3 = phoneStr.slice(-3);
    return `+xxx xxxx ${last3}`;
  };
  return (
    <span>
      Mã OTP gồm 6 số đã được gửi đến{' '}
      <HighlightPhone>{formatPhone(phone)}</HighlightPhone> qua zalo, sms hoặc
      cuộc gọi thoại
    </span>
  );
};

const EmailDescription = ({ email }) => {
  return (
    <span>
      Mã xác thực đã được gửi tới địa chỉ email{' '}
      <HighlightPhone>{email}</HighlightPhone>.
    </span>
  );
};

export const AccountOtp = props => {
  const {
    phone,
    email,
    typeOtp = 'sms',
    sendOtp,
    submitOtp,
    onResolved,
    onCancel,
    cancel = 'Bỏ qua'
  } = props;

  const {
    register,
    reset,
    setValue,
    getValues,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ mode: 'onBlur' });

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [disabledOTP, setDisabledOTP] = useState(false);
  const [hotline, setHotline] = useState('');

  const calledRef = useRef(false);

  useEffect(() => {
    if (!phone || calledRef.current) return;
    calledRef.current = true;
    getHotline(phone);
  }, [phone]);

  const handleSendOtp = async () => {
    const resp = await sendOtp();
    if (resp.success) {
      toast.success(resp.response.message);
    } else {
      reset({ [fieldNames.otp]: getValues(fieldNames.otp) });
      toast.error(resp.error.message);
    }
  };

  const getHotline = async phone => {
    const resp = await jobServices.getHotline({ phone });
    if (resp.success) {
      setHotline(resp.data.hotline);
    }
  };

  const onSubmitHandler = async data => {
    const resp = await submitOtp(data);
    if (resp.success) {
      if (onResolved) onResolved({ ...resp.data, otp: data.otp, phone: phone });
      setDisabledOTP(false);
    } else {
      if (resp.error.code == 'otp_is_limited') {
        setDisabledOTP(true);
      } else {
        setDisabledOTP(false);
      }
      setError('otp', { type: 'custom', message: resp.error.message });
    }
  };

  const handleCallHotline = () => {
    if (!isMobile) return;
    window.location.href = `tel:${hotline}`;
  };

  return (
    <AccountOtpContainer>
      <form onSubmit={handleSubmit(onSubmitHandler)}>
        <AccountOtpDescription>
          {typeOtp === 'email' ? (
            <EmailDescription email={email} />
          ) : (
            <PhoneDescription phone={phone} />
          )}
        </AccountOtpDescription>
        <OTPInput
          length={6}
          onChange={v => setValue('otp', v)}
          error={errors?.otp?.message}
          register={register('otp', {
            required: 'Bạn chưa nhập mã xác thực OTP.',
            validate: value => value.length == 6 || 'Mã OTP phải bao gồm 6 số.'
          })}
          disabledOTP={disabledOTP}
        />

        <OtpCountdown
          time={60}
          callback={handleSendOtp}
          StyledWrapper={StyledCountdown}
        />

        <Button
          type="submit"
          variant={'solidBlue'}
          spinner={isSubmitting}
          disabled={isSubmitting}
        >
          <span>Xác thực</span>
        </Button>
        {onCancel ? (
          <ButtonCancel disabled={isSubmitting} onClick={onCancel}>
            <span>{cancel}</span>
          </ButtonCancel>
        ) : null}
        {hotline && (
          <HotlineWrapper>
            <img src="/icons/20/i-red.svg" width={20} height={20} />
            <HotlineContent>
              <p className="content">Bạn chưa nhận được OTP?</p>
              <p className="description">
                Gọi ngay đến hotline:{' '}
                <span onClick={handleCallHotline}>{hotline}</span> để nhận mã
                ngay
              </p>
            </HotlineContent>
          </HotlineWrapper>
        )}
      </form>
    </AccountOtpContainer>
  );
};

AccountOtp.propTypes = {
  phone: PropTypes.string,
  sendOtp: PropTypes.func.isRequired,
  submitOtp: PropTypes.func.isRequired
};
