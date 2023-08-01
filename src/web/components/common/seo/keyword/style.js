import styled from "styled-components";
import { device } from "styles/break-points";
import { Resources } from "resources";

export const KeywordTopWrapper = styled.div`
  padding: 30px 0px 20px 0px;

  ${device.down.lg`
    padding: 18px 16px 0px 16px;
    h3 {
      font-size: 18px;
    }
  `};
`;

export const KeywordTopContentWrapper = styled.ul`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  overflow: hidden;
  margin-top: 18px;
  padding: 0;
  color: var(--cement-dark);
  font-size: 12px;
  list-style: disc inside;
  ${(props) => (props.more ? "max-height: 200px" : "")};
  ${device.up.lg`
    max-height: unset;
    margin-top: 30px;
  `};
`;

export const KeywordTopContentBlock = styled.li`
  width: 20%;
  padding-right: 15px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${device.down.lg`
    width: 50%;
  `}
  a {
    color: var(--cement-dark);
    font-size: 12px;
  }
`;

const ButtonKeywordTopWrapper = styled.div`
  width: 100%;
  display: none;
  position: relative;
  :after {
    content: "";
    width: 100%;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 31.36%);
    position: absolute;
    display: ${(props) => (props.more ? "unset" : "none")};
    height: 30px;
    bottom: 35px;
  }

  ${device.down.lg`
    display: flex;
    justify-content: center;
  `}
`;

const ButtonKeywordTopBlock = styled.div`
  cursor: pointer;
  padding: 4px 10px;

  span {
    color: var(--rug-default);
    font-size: 12px;
    font-weight: 700;
  }
  img {
    vertical-align: middle;
    margin-left: 5px;
  }
  img.icon-close {
    transform: rotate(180deg);
  }
`;

export const ButtonKeywordTop = ({ more, setMore }) => {
  return (
    <ButtonKeywordTopWrapper more={more}>
      <ButtonKeywordTopBlock onClick={() => setMore(!more)}>
        <span>{more ? "Mở rộng" : "Thu nhỏ"}</span>
        <img
          className={more ? "" : "icon-close"}
          src={Resources.icon.staticUrl + "/images/icon/12/arrow/down/lineal-blue.svg"}
          alt=""
        />
      </ButtonKeywordTopBlock>
    </ButtonKeywordTopWrapper>
  );
};
