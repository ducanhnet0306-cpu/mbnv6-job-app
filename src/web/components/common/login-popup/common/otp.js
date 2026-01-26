import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { Button, ButtonVariant } from '@/components/common/form';
import { toast } from 'react-toastify';
import OTPInput from './otp-input';
import { OtpCountdown } from '../../otp-countdown';
import { useState } from 'react';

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
    font-size: 12px;
    line-height: 18px;
  }
`;

const HighlightPhone = styled.span`
  font-size: 12px;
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

const fieldNames = {
  otp: 'otp'
};

const PhoneDescription = ({ phone }) => {
  return (
    <span>
      Bạn hãy <HighlightPhone>nhận cuộc gọi </HighlightPhone>đến số{' '}
      <HighlightPhone>{phone}</HighlightPhone> hoặc kiểm tra tin nhắn{' '}
      <HighlightPhone>SMS, Zalo</HighlightPhone> để lấy mã xác thực OTP.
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

  const [disabledOTP, setDisabledOTP] = useState(false);

  const handleSendOtp = async () => {
    const resp = await sendOtp();
    if (resp.success) {
      toast.success(resp.response.message);
    } else {
      reset({ [fieldNames.otp]: getValues(fieldNames.otp) });
      toast.error(resp.error.message);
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
          variant={ButtonVariant.solidBlue}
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
      </form>
    </AccountOtpContainer>
  );
};

AccountOtp.propTypes = {
  phone: PropTypes.string,
  sendOtp: PropTypes.func.isRequired,
  submitOtp: PropTypes.func.isRequired
};
