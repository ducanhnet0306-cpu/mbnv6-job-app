import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import ReCaptcha from 'components/common/captcha/google-recaptcha';
import { validationsPassword } from 'utils/validation';
import { userServices } from '@/services';
import {
  CloseIcon,
  EyeIcon,
  ModalHeader,
  RegisterPasswordContent,
  SubModalBackDrop,
  SubModalContent,
  SubModalDialog,
  SubModalWrapper
} from './style';
import {
  Button,
  ButtonVariant,
  Input,
  InputError,
  InputWithIcon
} from '@/components/common/form';
import { Constant } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { storage } from '@/browser/storage';

export const ResetPasswordModal = ({ onClose, data, dispatch }) => {
  const [captchaPassword, setCaptchaPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: data });

  const onLoginSuccess = async token => {
    storage.setCache(Constant.storageKey.token, token);
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({ type: userAction.LOGIN, payload: { self: { ...resp.data } } });
    }
  };

  const onSubmit = async data => {
    const resetPassResp = await userServices.resetPassword({ ...data });

    if (resetPassResp.success) {
      toast.success(resetPassResp.data.message);
      const loginResp = await userServices.login({
        phone: data.phone,
        password: data.password,
        captcha: captchaPassword
      });
      if (loginResp.data.access_token) {
        toast.success(loginResp.data.message);
        onLoginSuccess(loginResp.data.access_token);
        onClose();
      } else {
        toast.error(loginResp.error.message);
      }
    } else {
      toast.error(resetPassResp.error.message);
    }
  };

  return (
    <>
      <SubModalBackDrop />

      <SubModalWrapper>
        <SubModalDialog>
          <SubModalContent>
            <ModalHeader>
              <span />
              <p>Tạo mật khẩu</p>
              <CloseIcon onClick={onClose} />
            </ModalHeader>

            <RegisterPasswordContent>
              <form onSubmit={handleSubmit(onSubmit)}>
                <p className="notice">
                  Mật khẩu dùng đăng nhập{' '}
                  <span className="special">Muaban.net</span>
                  {' & '}
                  <span className="special">Vieclam.net</span>
                </p>

                <div>
                  <InputWithIcon iconPosition="right">
                    <Input
                      {...register('password', validationsPassword())}
                      placeholder="Tạo mật khẩu có ít nhất 6 ký tự"
                      aria-invalid={!!errors.password}
                      type={showPassword ? 'text' : 'password'}
                    />
                    <EyeIcon
                      type="button"
                      show={showPassword}
                      onClick={() => setShowPassword(!showPassword)}
                    />
                  </InputWithIcon>
                  {errors.password && (
                    <InputError>{errors.password.message}</InputError>
                  )}
                </div>

                <Button type="submit" variant={ButtonVariant.solidBlue}>
                  Tạo mật khẩu
                </Button>

                <div>
                  <Button variant={ButtonVariant.ghost} onClick={onClose}>
                    Bỏ qua
                  </Button>
                </div>

                <ReCaptcha
                  onResolved={token => setCaptchaPassword(token)}
                  executeOnLoad={true}
                />
              </form>
            </RegisterPasswordContent>
          </SubModalContent>
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
