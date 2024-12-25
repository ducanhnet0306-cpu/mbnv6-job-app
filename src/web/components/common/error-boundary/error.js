import { Button, ButtonVariant } from '@/components/common/form';
import { device } from '@/styles/break-points';
import React from 'react';
import styled from 'styled-components';

const ErrorWrapper = styled.div`
  margin: 50px auto;
  max-width: 600px;
  text-align: center;
  padding: 16px;

  p {
    margin-top: 4px;

    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #000;
  }

  ${device.down.md`
    padding: 8px;
  `}
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 12px;
  justify-content: center;
  align-items: center;

  button {
    max-width: 200px;
  }

  ${device.down.md`
    flex-direction: column;
  `}
`;

function ErrorComponent() {
  const goToHome = () => {
    window.location.href = '/';
  };

  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <ErrorWrapper>
      <img
        src="/images/error-boundary.png"
        alt="error"
        width={147}
        height={147}
      />

      <p>Có lỗi xảy ra trong quá trình xử lý, xin vui lòng thử lại sau</p>

      <ButtonWrapper>
        <Button variant={ButtonVariant.solidBlue} onClick={refreshPage}>
          Tải lại trang
        </Button>

        <Button variant={ButtonVariant.outlineDarker} onClick={goToHome}>
          Về trang chủ
        </Button>
      </ButtonWrapper>
    </ErrorWrapper>
  );
}

export default ErrorComponent;
