import { useEffect, useState } from 'react';
import styled from 'styled-components';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { device } from 'styles/break-points';
import { Constant, Resources } from '@/resources';
import { jobServices } from '@/services';
import { toastUnimplementFeature } from '@/utils/common';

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
`;

const MenuMobileItemWrapper = styled.li`
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  padding-bottom: 10px;
  cursor: pointer;
  position: relative;
  width: 72px;
  height: 74px;

  &.activeMenu {
    span {
      color: #02296a;
    }
  }

  > a,
  .personal {
    display: flex;
    flex-direction: column;
    gap: 3px;
    align-items: center;
    color: var(--cement-dark);
  }

  span {
    font-size: 10px;
    line-height: 15px;
    text-align: center;
  }
`;

const AddPostItem = styled(Link)`
  position: relative;
  top: -12px;
`;

const AddPostIcon = styled.span`
  background: url('/icons/add_posting.svg') no-repeat center;
  width: 48px;
  height: 48px;
`;

const mobileIconDefault = (icon, active) =>
  `/icons/${icon}${active ? '-active' : ''}.svg`;
const Icon = styled.span`
  width: 20px;
  height: 20px;
  background: url(${props => mobileIconDefault(props.icon, props.active)})
    no-repeat center;

  ${props =>
    props.active &&
    `
    background-color: #02296A1A;
    width: 60px;
    height: 30px;
    border-radius: 16px;
  `}
`;

const NotiNum = styled.div`
  position: absolute;
  font-size: 10px;
  color: #ffffff;
  border-radius: 50%;
  padding: 0px 6px;
  width: 20px;
  height: 20px;
  background-color: #ff424e;
  top: 2px;
  right: 12px;
  text-overflow: ellipsis;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const UNIMPLEMENT_MENUS = ['manage_listing'];

/* Header Components */
export const MenuMobileItem = ({
  item,
  setShowPersonal,
  active,
  setActive
}) => {
  const [totalUnread, setTotalUnread] = useState(0);

  useEffect(() => {
    if (item.code === Constant.menu.code.personal) {
      getBadge();
    }
  }, []);

  const getBadge = async () => {
    const res = await jobServices.getUnread();
    if (res.success) {
      setTotalUnread(res.data.total);
    }
  };

  const router = useRouter();
  const routerActive = () => {
    setTimeout(() => {
      if (router.pathname === Resources.pages.personal) {
        onClickMenuItem({ code: 'personal' }, true);
      } else {
        setShowPersonal(false);
        if (router.pathname == item.url) {
          setActive(item.code);
        }
        // bodyOverflow(false);
      }
    }, 100);
  };

  useEffect(() => {
    routerActive();
  }, [router.pathname]);

  const onClickMenuItem = (item, showPersonal) => {
    if (UNIMPLEMENT_MENUS.includes(item.code)) {
      toastUnimplementFeature();
      return;
    }

    setActive(item.code);
    setShowPersonal(showPersonal);
    // bodyOverflow(showPersonal);
    if (showPersonal) {
      router.push(Resources.pages.personal);
    }
  };

  return (
    <MenuMobileItemWrapper className={active == item.code ? 'activeMenu' : ''}>
      {item.action == 'link' ? (
        <>
          {item.code == 'add_posting' ? (
            <AddPostItem
              href={'#'}
              prefetch={false}
              onClick={toastUnimplementFeature}
            >
              <AddPostIcon />
              <span className="title">{item.name}</span>
            </AddPostItem>
          ) : (
            <Link
              href={UNIMPLEMENT_MENUS.includes(item.code) ? '#' : item.url}
              prefetch={false}
              onClick={() => {
                onClickMenuItem(item, false);
              }}
            >
              <Icon icon={item.code} active={active === item.code} />
              <span>{item.name}</span>
            </Link>
          )}
        </>
      ) : (
        <div
          className="personal"
          onClick={() => {
            onClickMenuItem(item, true);
          }}
        >
          <Icon icon={item.code} active={active === item.code} />
          <span>{item.name}</span>
          {totalUnread > 0 && <NotiNum>{totalUnread}</NotiNum>}
        </div>
      )}
    </MenuMobileItemWrapper>
  );
};
