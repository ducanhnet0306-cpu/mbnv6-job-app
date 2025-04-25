import React from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import { validationsEmail } from '@/utils/validation';
import { Button, ButtonVariant, Input } from '../../form';
import { useForm } from 'react-hook-form';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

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

const EmailPopup = ({ onClose, setEmail }) => {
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
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { email: '' } });

  const onSubmit = async data => {};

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
      onClose={onClose}
      closeWhenClickOutside={true}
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
              <div>
                <Input
                  {...register('email', {
                    ...validationsEmail('Nhập email để bật tính năng này'),
                    maxLength: {
                      value: 150,
                      message: 'Độ dài tối đa là 150 ký tự'
                    },
                    onChange: e => {
                      setValue('email', e.target.value);
                      setEmail(e.target.value);
                    }
                  })}
                  placeholder="Email"
                  aria-invalid={!!errors['email']}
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
        >
          Bật tính năng
        </Button>
      }
    />
  );
};

export default EmailPopup;
