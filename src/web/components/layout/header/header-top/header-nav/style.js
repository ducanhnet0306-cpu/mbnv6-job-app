import styled from "styled-components";
import { device } from "styles/break-points";
import { Resources } from "resources";
import Link from "next/link";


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
    content: "";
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
  background: url(${(props) => props.url}) no-repeat;
`;

export const ButtonArrow = styled.button`
  cursor: pointer;
  width: 16px;
  height: 16px;
  border: none;
  outline: none;
  background-color: transparent;
  background: url(${Resources.icon.staticUrl}/images/icon/16/arrow/right/lineal.svg) no-repeat center;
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
      <Link href={item.url ? item.url : "#"}>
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
`

export const TotalNotification = ({total}) => {
  return (
    <CircleWrapper>
      <span>{total}</span>
    </CircleWrapper>
  )
}

export const MenuWrapper = styled.ul`
  display: flex;
  flex: 9;
  align-items: center;
  justify-content: flex-end;
  list-style: none;

  padding: 0;
  margin: 0;
  ${device.down.lg`
    display: none;
    flex: 0;
  `};

  ${device.up.lg`
    height: 48px;
  `};
`;
export const MenuItemWrapper = styled.li`
  display: flex;
  padding: 0;
  margin: 0;
  position: relative;
  cursor:pointer;
  margin-right: 50px;
  a {
    display: flex;
    align-items: center;
    position: relative;
  }
  &:last-child {
    margin-right: 0;
  }
`;
export const ButtonRouting = styled.button`
  display: flex;
  align-items: center;
  position: relative;
  font-size: 16px;
  background: transparent;
  &:hover {
    color: var(--default);
  }
`
