import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { userServices } from '@/services';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import {
  FooterWrapper,
  InputPasswordItem,
  LoginHeader,
  LogoWrapper,
  ModalHeader,
  StepWrapper
} from './style';
import { ModalLoader } from '../loader';
import { Button } from '../form';
import { userAction } from '@/context/actions/user-action';
import { STEP } from '.';
import { device } from '@/styles/break-points';
import { MBNUrl } from '@/resources';

const LoginContent = styled.form`
  display: flex;
  flex-direction: column;
`;

const InputGroupItem = styled.div`
  position: relative;
  margin-top: 24px;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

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

const fieldNames = {
  oldPassword: 'oldPassword',
  newPassword: 'newPassword',
  apiError: 'apiError'
};

const StepChangePassword = ({ onClose, onSetStep }) => {
  const [loading, setLoading] = useState(true);
  const {
    register,
    reset,
    getValues,
    setValue,
    handleSubmit,
    trigger,
    setError,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({ mode: 'onBlur' });
  const {
    state: {
      user: { authorized, self }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    dataLayer.push({
      event: 'PageView',
      page_type: 'Dashboard',
      page_platform: 'Web',
      page_category_lv1: 'Thông tin tài khoản',
      page_category_lv2: 'Đổi mật khẩu',
      user_id: self?.id ?? null
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 50);
    return () => clearTimeout(timer);
  }, []);

  const onSubmitHandler = async data => {
    const resp = await userServices.changePassword({
      password: data.newPassword,
      password_old: data.oldPassword
    });

    if (resp.success) {
      toast.success(
        'Mật khẩu đã được thay đổi thành công. Vui lòng đăng nhập lại.'
      );
      onCompleted();
    } else {
      reset(data);
      if (resp.error.code == 'password_old_is_invalid_times') {
        setError(fieldNames.oldPassword, {
          type: 'custom',
          message: resp.error.message
        });
      } else {
        toast.error(resp.error.message);
      }
    }
  };

  const onCompleted = async () => {
    await userServices.logout();
    storage.removeCache('token');
    dispatch({
      type: userAction.LOGOUT,
      payload: { self: null, jobseeker: null }
    });
    onSetStep(STEP.LOGIN);
  };

  if (loading) {
    return (
      <StepWrapper style={{ position: 'relative' }}>
        <ModalLoader />
      </StepWrapper>
    );
  }

  return (
    <Container id="account-change-password">
      <ContentHeader>
        <ModalHeader label={'Đổi mật khẩu'} onClose={onClose} />
        <StepWrapper>
          <LoginHeader>
            <span className="title">Xin chào bạn!</span>
            <span className="subtitle">{'Đổi mật khẩu'}</span>
            <img
              src="/icons/24/x-button.svg"
              alt=""
              width={24}
              height={24}
              onClick={onClose}
            />
          </LoginHeader>
          <LoginContent onSubmit={handleSubmit(onSubmitHandler)}>
            <InputPasswordItem
              {...{
                register,
                getValues,
                setValue,
                errors,
                field: fieldNames.oldPassword,
                trigger,
                label: 'Mật khẩu cũ',
                watch
              }}
            />

            <InputPasswordItem
              {...{
                register,
                getValues,
                setValue,
                errors,
                field: fieldNames.newPassword,
                trigger,
                label: 'Mật khẩu mới',
                watch
              }}
            />
            <InputGroupItem>
              <Button
                type="submit"
                variant={'solidBlue'}
                spinner={isSubmitting}
              >
                <span>Đổi mật khẩu</span>
              </Button>
            </InputGroupItem>
          </LoginContent>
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

export default StepChangePassword;
