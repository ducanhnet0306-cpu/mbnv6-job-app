import { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { Constant } from 'resources';
import { device } from 'styles/break-points';
import { Button, ButtonVariant } from 'components/common/form';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { jobseekerServices, otpServices, userServices } from '@/services';
import { CloseIcon, ModalHeader } from '../style';
import { storage } from '@/browser/storage';
import { userAction } from '@/context/actions/user-action';
import OTPInput from '@/components/common/otp-input';

const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9002;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  top: 0;
  ${device.down.lg`
    top: 30%;
  `}
`;

export const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    margin: 20px auto;
    min-height: calc(100% - 60px);
    max-width: 400px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;

export const SubModalContent = styled.div`
  padding-bottom: 24px;
  width: 490px;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: 100%;
  `}
  ${device.up.lg`
    margin: 0px auto;
  `}
`;

const SubModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
`;

const ValidateContent = styled.div`
  margin-top: 24px;
  background-color: var(--state-white);
  padding: 0 16px;
  border-radius: 0 0 16px 16px;

  ${device.down.lg`
    height: calc(100vh - 100px);
  `}

  form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  p.text-describle {
    font-size: 14px;
    line-height: 21px;
    text-align: center;
    color: #000;
  }

  .notice {
    display: flex;
    flex-direction: column;
    gap: 8px;

    p.sent-info {
      font-size: 14px;
      line-height: 21px;

      .phone {
        color: var(--default);
      }
    }
  }
`;

const OTPcountdown = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  p {
    color: #808089;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  span {
    color: #808089;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  button {
    color: #0b74e5;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    background-color: transparent;
    border: none;
  }
`;

const RenderPhone = ({
  item,
  moveBack,
  setValueForm,
  setDataAddPassword,
  clearErrorsForm,
  self,
  dispatch,
  successToast,
  phone,
  isCandidate,
  counter,
  resetCounter,
  setTriggerCaptcha,
  captcha,
  setJobseekerStatus,
  setOpenOTP,
  setVerified,
  setJobseeker,
  phoneExisted
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    setError,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });
  const [disableButton, setDisableButton] = useState(false);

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

  const reSendOTP = async () => {
    const res = await otpServices.send({
      captcha,
      phone,
      is_register: true,
      is_candidate: isCandidate
    });
    if (res.success) {
      setTriggerCaptcha(true);
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
    setDisableButton(false);
  };

  const onVerifyOTP = async data => {
    setDisableButton(true);
    const resp = await otpServices.verify({
      captcha,
      phone,
      otp: data.otp
    });

    if (resp.success) {
      setVerified(true);
      setTriggerCaptcha(true);
      if (self && !self.phone) {
        if (phoneExisted) {
          getJobSeekerByPhone(phone);
        } else {
          addPhone(data, resp.data.otp_verify);
        }
      } else {
        if (phoneExisted) {
          getJobSeekerByPhone(phone);
        } else {
          registerUserByPhone(data, resp.data.otp_verify);
        }
      }
      setOpenOTP(false);
    } else {
      setVerified(false);
      setError('otp', { type: 'custom', message: resp.error.message });
    }
    setDisableButton(false);
  };

  const addPhone = async (data, otp_verify) => {
    const resp = await userServices.addPhone({
      phone,
      otp: data.otp,
      otp_verify
    });

    if (resp.success) {
      if (successToast) {
        toast.success(successToast);
      }
      setValueForm(item.name, phone);
      clearErrorsForm(item.name);
      await getSelf();
      moveBack();
    } else {
      toast.error(resp.error.message);
    }
  };

  const registerUserByPhone = async (data, otp_verify) => {
    const resp = await userServices.register({
      captcha,
      phone,
      password: '',
      otp: data.otp,
      otp_verify,
      is_candidate: true
    });

    if (resp.success) {
      if (successToast) {
        toast.success(successToast);
      }
      setTriggerCaptcha(true);
      setValueForm(item.name, phone);
      onLoginSuccess(resp.data.access_token);
      // User chưa tồn tại, cần tạo mới mật khẩu.
      if (!resp.data.is_exists_candidate) {
        setDataAddPassword({
          id: resp.data.id,
          otp: data.otp,
          phone: data.phone,
          otp_verify
        });
      }
      clearErrorsForm(item.name);
      moveBack();
    } else {
      toast.error(resp.error.message);
    }
  };

  const getJobSeekerByPhone = async phone => {
    const resp = await jobseekerServices.getJobseekerByPhone({ phone });
    if (resp.success && resp.data) {
      setJobseekerStatus(Constant.status_cv.old);
      setJobseeker(resp.data);
    } else {
      setJobseekerStatus(Constant.status_cv.new);
    }
  };

  return (
    <SubModalContent>
      <ModalHeader>
        <div></div>
        <p>Xác thực OTP</p>

        <CloseIcon onClick={moveBack} />
      </ModalHeader>

      <ValidateContent>
        <form onSubmit={handleSubmit(onVerifyOTP)}>
          <OTPInput
            onChange={v => setValue('otp', v)}
            error={errors?.otp?.message}
            register={register('otp', {
              required: 'Thiếu mã OTP',
              validate: value => value.length == 6 || 'OTP phải đủ 6 số'
            })}
          />

          <div className="notice">
            <p className="sent-info">
              Mã OTP gồm 6 số được gửi đến{' '}
              <span className="phone">{getValues(item.name)}</span>
            </p>

            <OTPcountdown>
              <p>Không nhận được mã?&nbsp;</p>
              {counter > 0 ? (
                <span>Gửi lại({counter})</span>
              ) : (
                <button type="button" onClick={reSendOTP}>
                  Gửi lại
                </button>
              )}
            </OTPcountdown>
          </div>

          <Button
            type="submit"
            disabled={disableButton}
            variant={ButtonVariant.solidBlue}
          >
            Xác thực
          </Button>
        </form>
      </ValidateContent>
    </SubModalContent>
  );
};

export const VerifiedOTPModal = props => {
  const { active, setActive, item } = props;
  return (
    <>
      <SubModalBackDrop active={active} />
      <SubModalWrapper active={active}>
        <SubModalDialog>
          <RenderPhone
            item={item}
            moveBack={() => setActive(false)}
            {...props}
          />
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
