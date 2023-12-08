import styled from 'styled-components';
import { device } from 'styles/break-points';
import Link from 'next/link';

export const UserMenuWrapper = styled.div`
  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 10;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 300px;
  height: 500px;
  border-radius: 16px;
  overflow: hidden;

  > .scroll {
    overflow-y: auto;
    height: 100%;

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #dadcdf;
      border-left: 2px solid white;
      border-right: 2px solid white;
    }

    &::-webkit-scrollbar-thumb {
      background: #b1b3b5;
      border-radius: 8px;
      background-clip: padding-box;
    }
  }
`;

export const NotifyWrapper = styled.div`
  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 10;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 360px;
  height: 620px;
  border-radius: 16px;
  overflow: hidden;

  > .scroll {
    overflow-y: auto;
    height: 100%;

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #dadcdf;
      border-left: 2px solid white;
      border-right: 2px solid white;
    }

    &::-webkit-scrollbar-thumb {
      background: #b1b3b5;
      border-radius: 8px;
      background-clip: padding-box;
    }
  }
`;

/* Nav Styled */
export const NavbarWrapper = styled.div`
  position: absolute;
  top: 32px;
  right: 0px;
  width: 272px;
  border-radius: 1px;
  background-color: var(--state-white);
  box-shadow: 4px 4px 16px rgba(0, 0, 0, 0.08);
  z-index: 101;
  :before {
    content: '';
    cursor: pointer;
    position: absolute;
    top: -12px;
    right: 0px;
    width: 50%;
    height: 15px;
  }
  a {
    width: 100%;
    display: block;
  }
`;

export const NavbarItemWrapper = styled.div`
  overflow: hidden;
  width: 100%;
  a {
    display: block !important;
  }
`;

export const NavbarItemHead = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 14px;
  height: 40px;
  cursor: pointer;
  background-color: var(--cement-lightest);
  border-bottom: 1px solid var(--cement-lighter);
  :last-child {
    border-bottom: none;
    p {
      font-weight: 400;
    }
  }
  &:hover {
    p {
      color: var(--default);
    }
    background-color: var(--lightest);
  }
  p {
    flex: 1;
    margin: 0px;
    margin-left: 6px;
    font-weight: 700;
    color: var(--cement-darker);
  }
  &.active {
    .iconArrow {
      transform: rotate(90deg);
    }
    border-bottom: none;
  }
  a {
    padding: 0px 97px 0px 6px;
    font-weight: 700;
    color: var(--cement-darker);
  }
`;

const IconLeft = styled.div`
  width: 24px;
  height: 24px;
  opacity: 0.6;
  background: url(${props => props.url}) no-repeat;
`;

const ButtonArrow = styled.button`
  cursor: pointer;
  width: 16px;
  height: 16px;
  border: none;
  outline: none;
  background-color: transparent;
  background: url('/icons/arrow-right.svg') no-repeat center;
  opacity: 0.6;
`;

export const NavbarSubWrapper = styled.ul`
  list-style: none;
  li {
    height: 38px;
  }
  li > a {
    line-height: 38px;
    text-decoration: none;
    color: var(--cement-darkest);
    display: block;
    padding-left: 52px;
    color: var(--cement-darker);
  }
  li > a:hover {
    color: var(--default);
    background-color: var(--lightest);
  }
`;

/* Nav Components */

export const NavbarItemLogout = ({ item }) => {
  return (
    <>
      <IconLeft url={item.icon_url} />
      <p>{item.name}</p>
      <ButtonArrow />
    </>
  );
};

export const NavbarItem = ({ item, onClickNav }) => {
  return (
    <NavbarItemWrapper onClick={onClickNav}>
      <Link href={item.url ? item.url : '#'}>
        <NavbarItemHead>
          <IconLeft url={item.icon_url} />
          <p>{item.name}</p>
          <ButtonArrow className="iconArrow" />
        </NavbarItemHead>
      </Link>
    </NavbarItemWrapper>
  );
};

const CircleWrapper = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  position: absolute;
  text-align: center;
  background-color: var(--default);
  top: 0px;
  right: -24px;
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    color: var(--state-white);
    font-size: 11px;
  }
`;

export const TotalNotification = ({ total }) => {
  return (
    <CircleWrapper>
      <span>{total}</span>
    </CircleWrapper>
  );
};

export const MenuWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: flex-end;
  padding: 0;
  margin: 0;

  ${device.down.lg`
    display: none;
    flex: 0;
  `};
`;

export const MenuItemWrapper = styled.li`
  display: flex;
  padding: 0;
  margin: 0;
  position: relative;
  cursor: pointer;

  a {
    display: flex;
    align-items: center;
    position: relative;
  }
  &:last-child {
    margin-right: 0;
  }
`;

const ButtonRouting = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 40px;
  border-radius: 8px;
  padding: 8px 16px;

  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;
`;

export const AddPostingButton = styled(ButtonRouting)`
  background-color: #ffd670;
  width: fit-content;
  color: #000000;

  /* &:hover {
    background-color: #043c9a;
    box-shadow: 0px 1px 2px 1px #00000029;
  } */
`;

export const LoginButton = styled(ButtonRouting)`
  border: solid 1px #00000033;
  background-color: #fff;
  color: #212325;
  padding: 8px 24px;

  &:hover {
    background-color: #00000026;
    border-color: #00000026;
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

export const TopbarWrapper = styled.div`
  position: relative;
`;

export const TopbarIcon = styled.span`
  height: 40px;
  width: 40px;
  border-radius: 40px;
  padding: 8px;
  background-color: #ecedef;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

export const DropdownWrapper = styled.div`
  position: relative;
`;

export const UserMenuItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  .avatar {
    width: 40px;
    height: 40px;

    img {
      height: 100%;
      width: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
  }
`;
