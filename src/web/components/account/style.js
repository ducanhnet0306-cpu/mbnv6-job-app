import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';

const SocialLogin = styled.div`
  display: flex;
  align-items: center;
  margin-right: 32px;
  position: relative;
  cursor: pointer;
  width: 40px;
  height: 40px;
  &:last-child {
    margin-right: 0px;
  }
  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
  }
`;

export const SocialLoginFacebook = styled(SocialLogin)`
  &::after {
    background: url('${Resources.icon.staticUrl}/images/login/facebook.svg')
      no-repeat center;
    background-size: contain;
  }
`;

export const SocialLoginGoogle = styled(SocialLogin)`
  &::after {
    background: url('${Resources.icon.staticUrl}/images/login/google.svg')
      no-repeat center;
    background-size: contain;
  }
`;

export const SocialLoginZalo = styled(SocialLogin)`
  &::after {
    background: url('${Resources.icon.staticUrl}/images/login/zalo.svg')
      no-repeat center;
    background-size: contain;
  }
`;

export const SocialLoginYahoo = styled(SocialLogin)`
  &::after {
    background: url('${Resources.icon.staticUrl}/images/login/yahoo.svg')
      no-repeat center;
    background-size: contain;
  }
`;

const bgWhite = `
  ${device.down.lg`
    background-color: var(--state-white);
  `}
`;

const paddingZero = `
  ${device.down.md`
    padding-left: 0;
    padding-right: 0;
  `}
`;

export const AccountContainer = styled.div`
  ${device.down.md`
    padding: 0 20px;
  `}
  ${props => (props.paddingMobileZero ? paddingZero : null)};
  padding-bottom: ${props => (props.isBuyservice ? '24px' : '30px')};
`;

export const AccountContentWrapper = styled.div`
  position: relative;
  ${device.up.md`
    min-height: 900px;
    display: flex;
  `}
  ${device.down.md`
    flex-direction: column;
    padding: 0;
  `}
`;

export const AccountWrapper = styled.div`
  background-color: ${props =>
    props.bgColor ? props.bgColor : 'var(--cement-lightest)'};
  ${props => (props.bgMobileWhite ? bgWhite : null)};
`;

const AccountNavigatorWrapper = styled.div`
  display: flex;
  background-color: #fff;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  border-bottom: 1px solid var(--cement-light);
  height: 50px;
  ${device.up.lg`
    display: none;
  `}

  h6 {
    width: 100%;
    text-align: center;
    font-weight: bold;
  }
`;

const BackButton = styled.button`
  background: url('/icons/chevron-left.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

const CloseButton = styled.button`
  background: url('/icons/x-button.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

export const AccountNavigator = props => {
  const { onPress, title, btnRight, btnLeft, onPrev } = props;
  const router = useRouter();

  const onBack = () => {
    if (onPress) {
      onPress();
    } else {
      router.push('/');
    }
  };

  const RenderBtnRight = () => {
    if (btnRight) {
      return btnRight();
    }
    return <div></div>;
  };

  return (
    <AccountNavigatorWrapper>
      {btnLeft ? (
        <BackButton onClick={onPrev} />
      ) : (
        <div style={{ width: '24px', height: '24px' }}></div>
      )}
      <h6>{title}</h6>
      {btnRight ? <RenderBtnRight /> : <CloseButton onClick={onBack} />}
    </AccountNavigatorWrapper>
  );
};
