import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import styled from 'styled-components';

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

export const AccountContentMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 16px;
  ${device.up.lg`
    width: calc(100% - 324px - 16px);
  `}
  ${device.down.md`
    width: 100%;
    height: calc(var(--app-height) - 45px - 74px);
  `}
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

export const PageSectionGap = styled.div`
  display: flex;
  flex-flow: column wrap;
  align-items: center;
  > *:not(:last-child) {
    margin-bottom: 16px;
  }
  ${device.down.md`
    > *:not(:last-child) {
      margin-bottom: 0px;
    }
  `}
`;

const AccountNavigatorWrapper = styled.div`
  display: flex;
  background-color: #fff;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  border-bottom: 1px solid var(--cement-light);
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
      {btnLeft ? <BackButton onClick={onPrev} /> : <div></div>}
      <h6>{title}</h6>
      {btnRight ? <RenderBtnRight /> : <CloseButton onClick={onBack} />}
    </AccountNavigatorWrapper>
  );
};
