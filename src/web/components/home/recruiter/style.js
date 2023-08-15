import { Resources } from "@/resources";
import { device } from "@/styles/break-points";
import { numberWithDots } from "@/utils/common";
import Link from "next/link";
import { styled } from "styled-components";

export const RecruiterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 16px;
  padding-bottom: 24px;
  border: solid 1px #dfe7eb;
  border-radius: 12px;
  background-color: #fff;
  gap: 32px;

  ${device.down.lg`
    gap: 24px;
  `}
`;

export const RecruiterViewMore = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  align-self: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: #edf8fc;
  width: fit-content;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: var(--default);
`;

export const RecrutierListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Divider = styled.div`
  height: 1px;
  background-color: #ecedef;
`;

export const RecruiterTitle = styled.div`
  padding: 0 16px;

  h2 {
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
    color: #212325;
  }

  ${device.down.lg`
    h2 {
      font-size: 18px;
      line-height: 27px;
    }
  `}
`;

export const RecruiterList = styled.div`
  display: flex;
  flex-flow: row wrap;
  padding: 0 16px;
  gap: 8px;

  ${device.down.lg`
   
  `}
`;

const RecruiterItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: solid 1px #ecedef;
  border-radius: 8px;
  align-items: center;
  position: relative;

  a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  ${device.down.lg`
    padding: 2px 6px;
    gap: 4px;
  `}
`;

const Avatar = styled.div`
  width: 102px;
  height: 102px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${device.down.lg`
    width: 60px;
    height: 60px;
  `}
`;

const RecruiterName = styled.span`
  font-size: 15px;
  line-height: 23px;

  ${device.down.lg`
    font-size: 12px;
    line-height: 18px;
  `}
`;

export const RecruiterItem = item => (
  <RecruiterItemWrapper>
    <Avatar>
      <img src={item.avatar || "/images/avatar-default.png"} alt="avatar" />
    </Avatar>

    <Link href={`${Resources.pages.recruiters}/${item.id}`}>
      <RecruiterName>{numberWithDots(item.total_job)} công việc</RecruiterName>
    </Link>
  </RecruiterItemWrapper>
);
