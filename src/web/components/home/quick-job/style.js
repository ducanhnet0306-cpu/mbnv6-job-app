import styled from "styled-components";
import Link from "next/link";
import { device } from "@/styles/break-points";

export const QuickJobContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0;
  background-color: #fff;
  border-radius: 16px;

  .slick-track {
    display: flex;
    gap: 8px;
  }

  ${device.down.lg`
    .slick-track {
      padding: 0 16px;
    }
  `}
`;

export const QuickJobTitle = styled.h2`
  padding: 0 16px;
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;

  ${device.down.lg`
    padding: 0 8px;
  `}
`;

export const QuickJobSplitLine = styled.div`
  height: 1px;
  background-color: #ecedef;

  ${device.down.lg`
    display: none;
  `}
`;

const JobItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  padding: 16px 0;
  width: 158.33px;

  img {
    width: 56px;
    height: 56px;
  }

  ${device.down.lg`
    width: 100px;

    img {
      width: 48px;
      height: 48px;
    }
  `}
`;

const JobText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const JobItemTitle = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  text-align: center;

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
  `}
`;

const JobItemCount = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  text-align: center;

  ${device.down.lg`
    font-size: 12px;
    line-height: 18px;
  `}
`;

export const QuickJobItem = ({ icon_url, title, jobCount, url }) => (
  <Link href={url}>
    <JobItemWrapper>
      <img src={icon_url} />
      <JobText>
        <JobItemTitle>{title}</JobItemTitle>
        <JobItemCount>{jobCount} công việc</JobItemCount>
      </JobText>
    </JobItemWrapper>
  </Link>
);
