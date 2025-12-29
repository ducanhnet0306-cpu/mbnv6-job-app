import { device } from '@/styles/break-points';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';

const EmailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fcf5ef;

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 30px white inset !important;
  }
`;

const EmailHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px 24px 0px;

  > img {
    cursor: pointer;
  }

  ${device.down.lg`
    padding: 16px 16px 0;
  `}
`;

const EmailHeaderTitle = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  > span {
    color: #212325;
    font-size: 18px;
    font-weight: 600;
    line-height: 27px;
  }
`;

const EmailBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: white;
  border-radius: 16px;
  padding: 16px 24px 24px;

  ${device.down.lg`
    padding: 16px;
  `}
`;

const EmailBodyTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    color: #000;
    font-size: 16px;
    line-height: 24px;
  }

  > li {
    margin-left: 24px;
    color: #0671ca;
    font-size: 16px;
    line-height: 24px;
  }
`;

const EmailBodyContent = styled.form`
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
`;

const InputTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;

  > span {
    color: var(--state-negative);
    font-size: 12px;
    font-weight: 600;
    line-height: 18px;
  }
`;

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

const Input = styled.input`
  width: 100%;
  height: 48px;
  box-sizing: border-box;
  outline: none;
  border-radius: 4px;
  padding: 8px 48px 8px 16px;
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

const SendButton = styled.button`
  position: absolute;
  width: 32px;
  height: 32px;
  top: 33px;
  right: 8px;
`;

const validationsEmail = () => ({
  required: 'Vui lòng nhập Email',
  validate: value =>
    value.length == 0 ||
    /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(value) ||
    'Email sai định dạng'
});

const EmailContent = ({
  onSubmit,
  onClose,
  self,
  suggest,
  titleBody = 'Nhận thông báo ngay khi có tin đăng mới theo tiêu chí:'
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { email: self?.email || '' } });

  useEffect(() => {
    if (self?.email) {
      setValue('email', self.email);
    }
  }, [self]);

  return (
    <EmailWrapper>
      <EmailHeader>
        <EmailHeaderTitle>
          <img src="/icons/32/mail.svg" alt="" width={32} height={32} />
          <span>Tiếp cận tin đăng mới nhất</span>
        </EmailHeaderTitle>
        <img
          src="/icons/x-button.svg"
          alt=""
          width={24}
          height={24}
          onClick={onClose}
        />
      </EmailHeader>

      <EmailBody>
        <EmailBodyTitle>
          <span className="title">{titleBody}</span>
          {suggest && suggest.map((s, index) => <li key={index}>{s}</li>)}
        </EmailBodyTitle>

        <EmailBodyContent onSubmit={handleSubmit(onSubmit)}>
          <InputTitle>
            Email <span>*</span>
          </InputTitle>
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
            disabled={self?.email}
            placeholder="Nhập địa chỉ email"
          />
          <SendButton type="submit">
            <img src="/icons/32/send-btn.svg" width={32} height={32} alt="" />
          </SendButton>
          {errors['email'] && <ErrorSpan>{errors['email'].message}</ErrorSpan>}
        </EmailBodyContent>
      </EmailBody>
    </EmailWrapper>
  );
};

export default EmailContent;
