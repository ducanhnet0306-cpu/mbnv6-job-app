import { useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import { validationsEmail } from '@/utils/validation';
import { Button, ButtonVariant } from '../../form';
import { useForm } from 'react-hook-form';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import { toast } from 'react-toastify';
import { InputPlaceholder } from '../../recruit/style';
import { device } from '@/styles/break-points';

const Input = styled.input`
  width: 100%;
  height: 51px;
  box-sizing: border-box;
  outline: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;

  &::placeholder {
    color: #b1b3b5;
    font-size: inherit;
  }

  &:disabled {
    color: #b1b3b5;
    background-color: var(--cement-lightest);
    cursor: not-allowed;
  }
  &:read-only {
    background-color: var(--cement-lightest);
    cursor: not-allowed;
  }
  &:focus {
    border: 1px solid var(--rug-light);
  }
  border: 1px solid #dddde3;
  &[aria-invalid='true'],
  &[aria-valid='false'] {
    border: 1px solid var(--state-negative);
  }
  ${device.down.lg`
    font-size: 14px;
  `}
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
`;

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

const EmailPopup = ({ onClose, sourceCode = '' }) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { email: '' } });

  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const onFocus = () => setFocused(true);
  const onBlur = () => setFocused(false);

  const onSubmit = async data => {
    setLoading(true);
    const res = await jobseekerServices.autoApply({
      apply_auto: true,
      email: data.email,
      off_reason: '',
      source_code: sourceCode
    });

    if (res.success) {
      await reloadJobseeker();
      toast.success('Bật tính năng tự động ứng tuyển thành công');
      onClose();
    } else {
      toast.error(res?.error?.message);
    }
    setLoading(false);
  };

  const reloadJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    }
  };

  return (
    <Popup
      open
      width="400px"
      onClose={!loading ? onClose : () => {}}
      closeWhenClickOutside={loading ? false : true}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="306px"
      footerStyle={{ border: 'none' }}
      headerConfig={{ title: 'Ứng tuyển tự động' }}
      body={
        <BodyWrapper>
          <Title>
            Bạn cần có email để sử dụng tính năng này, không bỏ lỡ bất cứ thông
            tin nào từ nhà tuyển dụng.
          </Title>
          <div>
            <form
              id="email"
              onSubmit={handleSubmit(onSubmit)}
              autoComplete="off"
            >
              <div style={{ position: 'relative' }}>
                <InputPlaceholder isShow={focused || watch('email').length > 0}>
                  Email <span>*</span>
                </InputPlaceholder>
                <Input
                  {...register('email', {
                    ...validationsEmail('Nhập email để bật tính năng này'),
                    maxLength: {
                      value: 150,
                      message: 'Độ dài tối đa là 150 ký tự'
                    },
                    onChange: e => {
                      setValue('email', e.target.value);
                    }
                  })}
                  aria-invalid={!!errors['email']}
                  onFocus={onFocus}
                  onBlur={onBlur}
                />
                {errors['email'] && (
                  <ErrorSpan>{errors['email'].message}</ErrorSpan>
                )}
              </div>
            </form>
          </div>
        </BodyWrapper>
      }
      footer={
        <Button
          type="submit"
          variant={ButtonVariant.solidBlue}
          style={{ width: '100%' }}
          form="email"
          disabled={loading}
        >
          Bật tính năng
        </Button>
      }
    />
  );
};

export default EmailPopup;
