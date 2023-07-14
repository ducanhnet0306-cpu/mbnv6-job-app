import Link from "next/link";
import styled from "styled-components";
import { device } from "styles/break-points";
import { Resources } from "resources";
import { useRouter } from "next/router";
import { getHash } from 'utils/common';
import BackgroundImageStatic from "components/common/background-image";


/* Styled */
export const Wrapper = styled.div`
  justify-content: center;
  display: flex;
  ${device.down.lg`
    padding: 0 6px 0 0;
    position: absolute;
    top: 0;
    right: 0;
    width: 200px;
  `}
  ${device.up.lg`
    height: 50px;
    align-items: flex-end;
  `}
  @media (max-width: 360px){
    width: 160px;
  }
`;
const HomeWrapper = styled.ul`
  display: flex;
  list-style: none;
  flex-basis: 240px;
  ${device.down.lg`
    display:none;
  `};
`;
const Item = styled.li`
  position: relative;
  padding: 0 24px;
  height: 24px;
  white-space: nowrap;
  &:first-child {
    padding-left: 0;
    border-right: solid 1px var(--cement-lighter);
  }

  ${device.down.lg`
    font-size: 0.875rem;
  `};
  a {
    display: block;
    height: 22px;
    width: 100%;
  }
`;
const PostingButton = styled.div`
  flex-basis: 160px;
  ${device.down.lg`
    display:none
  `};
  button {
    cursor: pointer;
    float: right;
    width: 160px;
    height: 40px;
    line-height: 40px;
    background-color: var(--default);
    border-radius: 24px;
    box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.2);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    font-size: 16px;
  }
  button:hover {
    background: radial-gradient(
      50% 993.84% at 50% 50%,
      var(--light) 0%,
      var(--default) 100%
    );
    transition: all 1s ease;
  }
  button > span {
    color: var(--state-white);
    margin-right: 6px;
  }
`;

const menuHome = [
  {
    id: 1,
    name: "Trang chủ",
    url: "/",
  },
  {
    id: 2,
    name: "Bất động sản",
    url: "/bat-dong-san",
  },
];
/* Components */
export const HomeList = () => {
  return (
    <HomeWrapper>
      {menuHome.map((item) => {
        return (
          <Item key={item.id}>
            <Link href={item.url ?? "#"}>
              {item.name}
            </Link>
          </Item>
        );
      })}
    </HomeWrapper>
  );
};

export const PostingWrapper = () => {
  const router = useRouter();
  const hashurl = getHash(router.asPath)
  const pushPosting = () => {
    if (hashurl.id) {
      window.location.href = Resources.pages.post;
    }
    if (router.pathname != Resources.pages.post) {
      router.push(Resources.pages.post)
    }
  }
  return (
    <PostingButton
      onClick={pushPosting}
    >
      <button>
        <span>Đăng tin</span>
        <BackgroundImageStatic
          widthSize={'24px'}
          heightSize={'24px'}
          position={"-282px -197px"}
        />
      </button>
    </PostingButton>
  );
};
