import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  background-color: #fcf5ef;

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 30px white inset !important;
  }

  ${device.down.lg`
    gap: 16px;
  `}
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 16px 24px 0px;
  position: relative;
  user-select: none;

  .btn {
    cursor: pointer;
  }

  .notify {
    position: absolute;
    top: 4px;
    right: 48px;
    width: 120px;
    height: 120px;
    z-index: 1;
  }

  ${device.down.lg`
    padding: 16px 16px 0px;

    .notify {
      top: 7px;
      right: 40px;
      width: 108px;
      height: 108px;
    }
  `}
`;

const HeaderTitle = styled.div`
  color: #212325;
  font-size: 24px;
  font-weight: 600;
  line-height: 36px;
  z-index: 2;

  > span {
    color: #cc4100;
  }

  ${device.down.lg`
    font-size: 20px;
    line-height: 30px;
  `}
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: white;
  border-radius: 12px;
  padding: 24px;
  user-select: none;

  ${device.down.lg`
    padding: 16px;
  `}
`;

const BodyTitle = styled.p`
  color: #000;
  font-size: 16px;
  line-height: 24px;
`;

const BodyAction = styled.p`
  color: #000;
  font-size: 14px;
  line-height: 21px;
  padding: 12px 0;
  border-radius: 12px;
  background: #ecedef;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;

  > span {
    cursor: pointer;
    color: #0671ca;
  }

  ${device.down.lg`
    flex-direction: column;
    gap: 0;
  `}
`;

const NoLogin = ({
  onClose,
  setOpenLogin,
  setStep,
  setReturnUrl,
  setIsTracking
}) => {
  const onOpenLogin = () => {
    setOpenLogin(true);
    setStep('login');
    setReturnUrl(window.location.href);
    setIsTracking(false);
  };
  return (
    <Wrapper>
      <Header>
        <HeaderTitle>
          <span>Đăng nhập ngay</span> <br /> để nhận thông báo khi <br /> có tin
          mới
        </HeaderTitle>
        <img
          src="/icons/x-button.svg"
          alt=""
          width={24}
          height={24}
          onClick={onClose}
          className="btn"
        />

        <img src="/images/notify.png" alt="" className="notify" />
      </Header>
      <Body>
        <BodyTitle>
          Nhận thông báo qua email khi có tin đăng mới tương tự
        </BodyTitle>
        <BodyAction>
          Bạn đã có tài khoản chưa?{' '}
          <span onClick={onOpenLogin}>Đăng nhập/Đăng ký ngay</span>
        </BodyAction>
      </Body>
    </Wrapper>
  );
};

export default NoLogin;
