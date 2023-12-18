import styled, { css } from 'styled-components';
import Link from 'next/link';
import { device } from 'styles/break-points';
import { Constant, Resources } from '@/resources';

export const MenuMobileWrapper = styled.div`
  ${device.down.lg`
    display: block;
    width: 100%;
    height: 74px;
    position: fixed;
    bottom: 0;
    left: 0;
    background-color: var(--state-white);
    border-top: 1px solid var(--cement-light);
    box-shadow: 0px -2px 8px rgb(130 130 130 / 16%);
    z-index: 200;
  `}

  ${device.up.lg`
    display: none;
  `}
`;

export const MenuMobileListWrapper = styled.ul`
  display: flex;
  align-items: center;
  height: 74px;
  margin: 0;
  list-style: none;

  > li {
    height: 100%;
  }
`;

const MenuMobileItemWrapper = styled.li`
  flex: 1;

  > a {
    padding: 6px 0 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: center;

    span.title {
      color: #000;
      font-size: 12px;
      font-weight: 400;
      line-height: 18px;
    }
  }
`;

const MenuIconWrapper = styled.div`
  display: flex;
  position: relative;
  width: 60px;
  padding: 6px 0;
  border-radius: 8px;

  ${props =>
    props.bgColor &&
    css`
      background-color: ${props.bgColor};
    `}

  > img {
    margin: auto;
  }
`;

const MenuIcon = styled.img`
  width: 20px;
  height: 20px;
`;

const NotiNum = styled.div`
  position: absolute;
  top: 0;
  right: 0;

  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;

  padding: 0.5px 4px;
  background-color: #d93843;
  border-radius: 8px;
`;

const BgrColor = {
  employer: '#084AB9',
  jobseeker: '#23A95D'
};

/* Header Components */
export const MenuMobileItem = ({ item, authType, badgeCount }) => {
  const renderLink = () => (
    <MenuMobileItemWrapper>
      <Link href={item.url} prefetch={false}>
        <MenuIconWrapper bgColor={BgrColor[item.code]}>
          <MenuIcon alt="" src={item.icon_url} />
          {badgeCount > 0 && <NotiNum>{badgeCount}</NotiNum>}
        </MenuIconWrapper>

        <span className="title">{item.name}</span>
      </Link>
    </MenuMobileItemWrapper>
  );

  const renderChat = () => (
    <MenuMobileItemWrapper>
      <Link href={Resources.pages.chat()} prefetch={false} target="_blank">
        <MenuIconWrapper>
          <MenuIcon alt="" src={item.icon_url} />
          {badgeCount > 0 && <NotiNum>{badgeCount}</NotiNum>}
        </MenuIconWrapper>

        <span className="title">{item.name}</span>
      </Link>
    </MenuMobileItemWrapper>
  );

  const renderContent = () => {
    switch (item.action) {
      case Constant.menu.action.link:
        return renderLink();

      case Constant.menu.action.chat:
        return renderChat();
    }
  };

  if (item.auth_type && item.auth_type !== authType) {
    return null;
  }

  return <>{renderContent()}</>;
};
