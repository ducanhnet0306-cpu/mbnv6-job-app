import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import styled from 'styled-components';

const Header = styled.div`
  display: none;

  ${device.down.lg`
    display: flex;
  `}

  height: 50px;
  background-color: #fff;
  padding: 13px 16px;
  justify-content: space-between;
  align-items: center;
  border-bottom: solid 1px #ecedef;

  h3 {
    font-size: 18px;
    font-weight: 700;
    line-height: 24px;
  }
`;

const BackIcon = styled.button`
  background: url('/icons/chevron-left.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const MobileHeader = ({ title, onBack }) => {
  const router = useRouter();

  const onClickBack = () => {
    if (onBack) {
      onBack();
    } else {
      if (history.length === 1) {
        router.push('/');
      } else {
        router.back();
      }
    }
  };

  return (
    <Header>
      <BackIcon onClick={onClickBack} />
      <h3>{title}</h3>
      <span />
    </Header>
  );
};

export { MobileHeader };

export default MobileHeader;
