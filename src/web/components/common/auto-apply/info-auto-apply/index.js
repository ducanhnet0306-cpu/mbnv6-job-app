import { useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import { Button, ButtonVariant } from '../../form';
import { useForm } from 'react-hook-form';
import { validationsEmail } from '@/utils/validation';
import { toast } from 'react-toastify';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import { InputPlaceholder } from '../../recruit/style';
import { device } from '@/styles/break-points';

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

const InfoAutoApplyPopup = ({ onClose, jobseeker = {}, sourceCode = '' }) => {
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
    handleAutoApply(true, data.email, '');
  };

  const onAutoApplyWithEmail = async () => {
    handleAutoApply(true, jobseeker.email, '');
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
    setLoading(true);
    const resp = await jobseekerServices.autoApply({
      apply_auto: autoApply,
      email: email,
      off_reason: offReason,
      source_code: sourceCode
    });

    if (resp.success) {
      await reloadJobseeker();
      toast.success('Bật tính năng tự động ứng tuyển thành công');
      onClose();
    } else {
      toast.error(resp?.error?.message);
    }
    setLoading(false);
  };

  return (
    <Popup
      open
      width="400px"
      onClose={!loading ? onClose : () => {}}
      closeWhenClickOutside={loading ? false : true}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="66px"
      headerConfig={{ title: 'Ứng tuyển tự động' }}
      footerStyle={jobseeker?.apply_auto ? { border: 'none' } : null}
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
                Tính năng sẽ tự động tắt sau 7 ngày. Vui lòng bật lại nếu vẫn
                còn nhu cầu tìm việc.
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
                <div style={{ position: 'relative' }}>
                  <InputPlaceholder
                    isShow={focused || watch('email').length > 0}
                  >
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
            </EmailWrapper>
          )}
        </BodyWrapper>
      }
      footer={
        <>
          {!jobseeker?.apply_auto && (
            <>
              {jobseeker && !jobseeker?.email ? (
                <Button
                  type="submit"
                  variant={ButtonVariant.solidBlue}
                  style={{ width: '100%' }}
                  form="email"
                  disabled={loading}
                >
                  Bật tính năng
                </Button>
              ) : (
                <Button
                  variant={ButtonVariant.solidBlue}
                  style={{ width: '100%' }}
                  onClick={onAutoApplyWithEmail}
                  disabled={loading}
                >
                  Bật tính năng
                </Button>
              )}
            </>
          )}
        </>
      }
    />
  );
};

export default InfoAutoApplyPopup;
