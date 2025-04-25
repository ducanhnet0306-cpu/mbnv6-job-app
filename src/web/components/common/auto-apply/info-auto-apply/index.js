import React from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import { Button, ButtonVariant, Input } from '../../form';
import { useForm } from 'react-hook-form';
import { validationsEmail } from '@/utils/validation';
import { toast } from 'react-toastify';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const BodyWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding: 16px;

  > img {
    aspect-ratio: 15/9;
  }
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  > span {
    font-weight: 600;
    font-size: 14px;
    line-height: 150%;
    color: #000000;
  }
`;

const Badge = styled.div`
  background-color: #bf1d28;
  border-radius: 4px;
  padding: 2px 8px;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  color: #ffffff;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`;

const ContentItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 4px;

  > span {
    font-size: 14px;
    line-height: 150%;
    color: #000000;
  }
`;

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

const EmailWrapper = styled.div`
  margin-top: 12px;
`;

const InfoAutoApplyPopup = ({ onClose, jobseeker = {} }) => {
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

  const onSubmit = async data => {
    const resp = await handleAutoApply(true, data.email, '');

    if (resp.success) {
      await reloadJobseeker();
      toast.success('Bật tính năng tự động ứng tuyển thành công');
    } else {
      toast.error(resp?.error?.message);
    }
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

  const handleAutoApply = async (autoApply, email, offReason) => {
    const res = await otpServices.send({
      auto_apply: autoApply,
      email: email,
      off_reason: offReason
    });

    return res;
  };

  return (
    <Popup
      open
      width="400px"
      height={!isMobile ? '610px' : null}
      onClose={onClose}
      closeWhenClickOutside={true}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="66px"
      headerConfig={{ title: 'Ứng tuyển tự động' }}
      body={
        <BodyWrapper>
          <img src="/images/auto-apply/bg-1.png" alt="" />

          <Title>
            <Badge>Mới</Badge>
            <span>Kích hoạt ngay ứng tuyển tự động!</span>
          </Title>

          <Content>
            <ContentItem>
              <img
                src="/icons/20/check-yellow.svg"
                alt=""
                width={20}
                height={20}
              />
              <span>Tự động ứng tuyển vào các tin đăng phù hợp.</span>
            </ContentItem>
            <ContentItem>
              <img
                src="/icons/20/check-yellow.svg"
                alt=""
                width={20}
                height={20}
              />
              <span>Hoàn toàn miễn phí, tiết kiệm thời gian tìm việc.</span>
            </ContentItem>
            <ContentItem>
              <img
                src="/icons/20/check-yellow.svg"
                alt=""
                width={20}
                height={20}
              />
              <span>
                Tính năng sẽ tự động tắt sau 7 ngày. Vui lòng bật lại nết vẫn
                còn như cầu tìm việc.
              </span>
            </ContentItem>
          </Content>

          {jobseeker && !jobseeker.email && (
            <EmailWrapper>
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
            </EmailWrapper>
          )}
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

export default InfoAutoApplyPopup;
