import { useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import { bodyOverflow } from "utils/common";
import { device } from 'styles/break-points'
import { CommonIcon } from "components/common";
// import { jobApi } from "apis/job-api";

export const MenuMobileWrapper = styled.div`
  ${device.down.lg`
    display: block;
    width: 100%;
    height: 80px;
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
  height: 100%;
  padding: 0;
  margin: 0;
  list-style: none;
  align-items: center;
`;

export const MenuMobileItemWrapper = styled.li`
  height: 100%;
  flex: 1;
  cursor: pointer;
  position: relative;
  &.activeMenu {
    &:after {
      content: "";
      position: absolute;
      width: 100%;
      border-top: 2px solid var(--default);
      left: 0px;
      top: -1px;
    }
    a {
      color: var(--default);
    }
    span {
      color: var(--default);
    }
  }
  > a, .personal {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    align-items: center;
    color: var(--cement-dark);
    padding: 15px 0;
  }
  span {
    font-size: 13px;
    line-height: 16px;
    text-align: center;
  }
`;

export const PrimeIcon = styled(CommonIcon)`
  border-radius: 50%;
  background-color: var(--rug-default);
  width: 32px;
  height: 32px;
  background-position: -280px -193px;
  margin-top: -8px;
  margin-bottom: 6px;
`;

const StaticImage = styled(CommonIcon)`
  width: 22px;
  height: 22px;
  margin-bottom: 8px;
  background-position: ${props => props.position};
`

const NotiNum = styled.div`
  position: absolute;
  font-size: 10px;
  color: #FFFFFF;
  border-radius: 50%;
  padding: 0px 6px;
  width: 20px;
  height: 20px;
  background-color: #FF424E;
  top: 2px;
  right: 12px;
  text-overflow: ellipsis;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`

/* Header Components */
export const MenuMobileItem = ({ item, setShowPersonal, active, setActive, listPosition }) => {
  const [totalUnread, setTotalUnread] = useState(0);

  useEffect(() => {
    getBadge()
  }, [])

  const getBadge = async() => {
    const res ={}// await jobApi.getUnread()
    if (res.success) {
      setTotalUnread(res.response.total);
    }
  }

  const router = useRouter();
  const routerActive = () => {
    setTimeout(() => {
      if (router.asPath === '/dashboard/personal') {
        handleClickPersonal({ code: 'personal' }, true);
      } else {
        setShowPersonal(false);
        if (router.pathname == item.url) {
          setActive(item.code);
        }
        bodyOverflow(false);
      }
    }, 100);
  }
  useEffect(() => {
    routerActive();
  }, [router.pathname])

  const handleClickPersonal = (item, show) => {
    setActive(item.code);
    setShowPersonal(show);
    bodyOverflow(show);
    if (show) {
      router.push('/dashboard/personal')
    }
  }

  return (
    <MenuMobileItemWrapper className={active == item.code ? "activeMenu" : ""}>
      {item.action == "link" ?
        <Link href={item.url} prefetch={false}>
          {item.code == "add_posting" ? (
            <>
              <PrimeIcon />
              <span>{item.name}</span>
            </>
          ) : (
            <a onClick={() => { handleClickPersonal(item, false); }}>
              <StaticImage
                position={listPosition[item.code][active == item.code ? 'active' : 'unactive']}
              />
              <span>{item.name}</span>
            </a>
          )}
        </Link>
        : <div className="personal" onClick={() => { handleClickPersonal(item, true); }}>
          <StaticImage
            position={listPosition[item.code][active == item.code ? 'active' : 'unactive']}
          />
          <span>{item.name}</span>
          {totalUnread > 0 && <NotiNum>{totalUnread}</NotiNum>}
        </div>
      }
    </MenuMobileItemWrapper>
  );
};
