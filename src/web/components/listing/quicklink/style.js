import styled from "styled-components";
import { device } from "styles/break-points";
import Link from "next/link";
import { useState } from "react";
import BackgroundImageStatic from "components/common/background-image";

const QuickLinkWrapper = styled.div`
  background: var(--state-white);
  border: 1px solid var(--cement-lighter);
  border-radius: 8px;
  width: 100%;
  padding: 16px;
  margin-bottom: 8px;
  div {
    font-size: 15px;
    font-weight: bold;
  }
  ${device.down.lg`
    border-radius: 4px;
  `}
`;

const QuicLinkList = styled.ul`
  padding: 0;
  margin-left: 16px;
  li {
    color: var(--cement-darkest);
    position: relative;
    height: 32px;
    margin-top: 8px;
    a {
      display: block;
      width: 100%;
      font-size: 14px;
      line-height: 20px;
      padding: 6px 0px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }
`;

const ButtonWatchMore = styled.button`
  width: 100%;
  background: transparent;
  align-items: center;
  margin-top: 24px;
  font-size: 14px;
  line-height: 20px;
  color: var(--cement-darker);
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    margin-right: 5px;
  }
`;

export const QuickLinkBlock = ({ item }) => {
  const [wrap, setWrap] = useState(true);
  const max = wrap ? 6 : 100;
  return (
    <QuickLinkWrapper>
      <div>{item.title}</div>
      <QuicLinkList iswrap={wrap}>
        {item.items?.map((item, index) => {
          if (index < max) {
            return (
              <li key={item.id}>
                <Link href={item.url ?? "#"} prefetch={false} scroll={true}>
                  {item.name}
                </Link>
              </li>
            );
          }
        })}
      </QuicLinkList>
      {item.items?.length > 6 && (
        <ButtonWatchMore onClick={() => setWrap(!wrap)}>
          {wrap ? (
            <>
              <span>Xem thêm</span>
              <BackgroundImageStatic
                widthSize={"16px"}
                heightSize={"16px"}
                position={"-20px -20px"}
              />
            </>
          ) : (
            <>
              <span>Thu gọn</span>
              <BackgroundImageStatic
                widthSize={"16px"}
                heightSize={"16px"}
                position={"-98px -20px"}
              />
            </>
          )}
        </ButtonWatchMore>
      )}
    </QuickLinkWrapper>
  );
};
