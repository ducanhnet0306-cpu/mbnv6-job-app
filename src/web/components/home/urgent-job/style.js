import { device } from "@/styles/break-points";
import Link from "next/link";
import { styled } from "styled-components";

export const UrgentJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  border: solid 1px #dfe7eb;
  padding-bottom: 32px;
  background-color: #fff;

  ${device.down.lg`
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
  `}
`;

export const UrgentJobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const UrgentJobViewMore = styled.button`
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

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: var(--default);
`;

export const UrgentJobTitleWrapper = styled.div`
  padding: 16px;
  display: flex;
  gap: 12px;
  align-items: center;
  border-bottom: solid 1px #dfe7eb;

  h2 {
    font-size: 28px;
    font-weight: 700;
    line-height: 32px;
    color: #010203;
  }

  ${device.down.lg`
    h2 {
      font-size: 18px;
      font-weight: 700;
      line-height: 27px;
      border-bottom: none;
    }
  `}
`;

export const UrgentJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  padding: 0 8px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 1px;
  `}
`;

const UrgentJobCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex: 1;
  padding: 16px;
  border: solid 1px #b7efc3;
  border-radius: 4px;
  background: #f2fbf6;
  position: relative;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    flex-direction: column;
    padding: 12px;
    border: 0;
    border-bottom: solid 1px #e5e5e5;
    gap: 0;
  `}
`;

const Cover = styled.div`
  width: 118px;
  height: 118px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 4px;
  }

  ${device.down.lg`
    width: 86px;
    height: 86px;
    img {
      border-radius: 2px;
    }
  `}
`;

const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const UrgentBadge = styled.div`
  position: relative;
  top: 1px;
  left: -9px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 1px 0 1px 6px;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
  width: 82px;
  background-image: url("/images/urgent-bg.png");
  background-repeat: no-repeat;
`;

const JobOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const Title = styled.span`
  font-size: 15px;
  line-height: 23px;
  color: #010203;

  a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
  `}
`;

const RecruiterName = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  line-height: 21px;
  color: #64646d;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  color: #d14200;

  ${device.down.lg`
    font-size
  `}
`;

const JobExtend = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  &.only-desktop {
    ${device.down.lg`
      display: none;
    `}
  }

  &.only-mobile {
    ${device.up.lg`
      display: none;
    `}
  }
`;

const TimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const TimeAndLocationItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  font-size: 13px;
  line-height: 19.5px;
  color: #64646d;
`;

const FavoriteIcon = styled.span`
  width: 24px;
  height: 24px;
  padding: 4px;
  border-radius: 50%;
  background-repeat: no-repeat;
  background-image: url("/icons/heart-outline.svg");
  background-position: center;
  cursor: pointer;
  position: relative;
  z-index: 2;

  &:hover {
    background-color: rgba(255, 147, 98, 0.3);
  }
`;

export const UrgentJobItem = item => (
  <UrgentJobCardWrapper>
    <DesktopWrapper>
      <Cover>
        <img src={item.covers[0]} alt="picture" />
      </Cover>

      <Content>
        <UrgentBadge>
          <span>Tuyển gấp</span>
          <img src="/icons/urgent-job.svg" width={18} height={18} />
        </UrgentBadge>

        <JobOverview>
          <Title>
            <Link href={item.url}>{item.title}</Link>
          </Title>

          <RecruiterName>
            {item.recruiter_verified && (
              <img src="/icons/check-blue.svg" width={16} height={16} />
            )}
            <span>{item.recruiter_name}</span>
          </RecruiterName>
          <Salary>{item.price_display}</Salary>
        </JobOverview>

        <JobExtend className="only-desktop">
          <TimeAndLocationWrapper>
            <TimeAndLocationItem>
              <img src="/icons/clock.svg" width={16} height={16} />
              <span>{item.publish_display}</span>
            </TimeAndLocationItem>

            <TimeAndLocationItem>
              <img src="/icons/location.svg" width={16} height={16} />
              <span>{item.location}</span>
            </TimeAndLocationItem>
          </TimeAndLocationWrapper>

          <FavoriteIcon />
        </JobExtend>
      </Content>
    </DesktopWrapper>

    <JobExtend className="only-mobile">
      <TimeAndLocationWrapper>
        <TimeAndLocationItem>
          <img src="/icons/clock.svg" width={16} height={16} />
          <span>{item.publish_display}</span>
        </TimeAndLocationItem>

        <TimeAndLocationItem>
          <img src="/icons/location.svg" width={16} height={16} />
          <span>{item.location}</span>
        </TimeAndLocationItem>
      </TimeAndLocationWrapper>

      <FavoriteIcon />
    </JobExtend>
  </UrgentJobCardWrapper>
);
