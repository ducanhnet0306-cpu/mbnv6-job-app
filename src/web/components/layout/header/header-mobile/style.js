import { useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import { bodyOverflow } from "utils/common";
import { device } from "styles/break-points";
import { CommonIcon } from "components/common";
// import { jobApi } from "apis/job-api";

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
    &:after {
      content: "";
      position: absolute;
      width: 100%;
      left: 0px;
      top: -1px;
    }

    span {
      color: var(--default);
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

const AddPostIcon = styled(CommonIcon)`
  background-color: var(--rug-default);
  width: 48px;
  height: 48px;
  background-position: -274px -185px;
`;

const StaticImage = styled(CommonIcon)`
  width: 22px;
  height: 22px;
  background-position: ${props => props.position};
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

/* Header Components */
export const MenuMobileItem = ({
  item,
  setShowPersonal,
  active,
  setActive,
  listPosition
}) => {
  const [totalUnread, setTotalUnread] = useState(0);

  useEffect(() => {
    getBadge();
  }, []);

  const getBadge = async () => {
    const res = {}; // await jobApi.getUnread()
    if (res.success) {
      setTotalUnread(res.response.total);
    }
  };

  const router = useRouter();
  const routerActive = () => {
    setTimeout(() => {
      if (router.asPath === "/dashboard/personal") {
        onClickMenuItem({ code: "personal" }, true);
      } else {
        setShowPersonal(false);
        if (router.pathname == item.url) {
          setActive(item.code);
        }
        bodyOverflow(false);
      }
    }, 100);
  };

  useEffect(() => {
    routerActive();
  }, [router.pathname]);

  const onClickMenuItem = (item, showPersonal) => {
    setActive(item.code);
    setShowPersonal(showPersonal);
    bodyOverflow(showPersonal);
    if (showPersonal) {
      router.push("/dashboard/personal");
    }
  };

  return (
    <MenuMobileItemWrapper className={active == item.code ? "activeMenu" : ""}>
      {item.action == "link" ? (
        <>
          {item.code == "add_posting" ? (
            <AddPostItem href={item.url} prefetch={false}>
              <AddPostIcon />
              <span className="title">{item.name}</span>
            </AddPostItem>
          ) : (
            <Link
              href={item.url}
              prefetch={false}
              onClick={() => {
                onClickMenuItem(item, false);
              }}
            >
              <StaticImage
                position={
                  listPosition[item.code][
                    active == item.code ? "active" : "unactive"
                  ]
                }
              />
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
          <StaticImage
            position={
              listPosition[item.code][
                active == item.code ? "active" : "unactive"
              ]
            }
          />
          <span>{item.name}</span>
          {totalUnread > 0 && <NotiNum>{totalUnread}</NotiNum>}
        </div>
      )}
    </MenuMobileItemWrapper>
  );
};
