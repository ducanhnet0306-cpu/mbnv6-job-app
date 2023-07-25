import BackgroundImageStatic from "@/components/common/background-image";
import { Resources } from "@/resources";
import { device } from "@/styles/break-points";
import Link from "next/link";
import { styled } from "styled-components";

export const LatestJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  border: solid 1px #dfe7eb;
  padding: 16px 0 24px 0;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
  `}
`;

export const LatestJobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const LatestJobViewMore = styled.button`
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
  color: #084ab9;
`;

export const LatestJobTitle = styled.h2`
  padding: 0 16px;
  display: flex;
  gap: 12px;
  align-items: center;

  ${device.down.lg`
    padding: 16px;
    border-bottom: solid 1px #e5e5e5;
  `}
`;

export const LatestJobList = styled.div`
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

const LatestJobCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex: 1;
  padding: 16px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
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
  gap: 2px;
  flex: 1;
`;

const JobOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const JobTitle = styled.span`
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

  span.verified {
    width: 16px;
    height: 16px;
    background-position: -596px -110px;
    border-radius: 50%;
    background-repeat: no-repeat;
    background-image: url(${Resources.icon.backgroundIcons});
  }

  ${device.down.lg`
    gap: 4px;
  `}
`;

const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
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
  border-radius: 50%;
  background-repeat: no-repeat;
  background-image: url(${Resources.icon.backgroundIcons});
  background-position: -372px -196px;
  cursor: pointer;
  position: relative;
  z-index: 2;

  &:hover {
    background-color: rgba(255, 147, 98, 0.3);
  }
`;

export const UrgentJobItem = item => (
  <LatestJobCardWrapper>
    <DesktopWrapper>
      <Cover>
        <img src={item.covers[0]} alt="picture" />
      </Cover>

      <Content>
        <JobOverview>
          <JobTitle>
            <Link href={Resources.url.rootUrl + item.url}>{item.title}</Link>
          </JobTitle>
          <RecruiterName>
            {item.recruiter_verified && <span className="verified" />}
            <span>{item.recruiter_name}</span>
          </RecruiterName>
          <Salary>{item.price_display}</Salary>
        </JobOverview>

        <JobExtend className="only-desktop">
          <TimeAndLocationWrapper>
            <TimeAndLocationItem>
              <BackgroundImageStatic
                widthSize="16px"
                heightSize="16px"
                position="-45px -73px"
              />
              <span>{item.publish_display}</span>
            </TimeAndLocationItem>

            <TimeAndLocationItem>
              <BackgroundImageStatic
                widthSize="16px"
                heightSize="16px"
                position="-19px -72px"
              />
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
          <BackgroundImageStatic
            widthSize="16px"
            heightSize="16px"
            position="-45px -73px"
          />
          <span>{item.publish_display}</span>
        </TimeAndLocationItem>

        <TimeAndLocationItem>
          <BackgroundImageStatic
            widthSize="16px"
            heightSize="16px"
            position="-19px -72px"
          />
          <span>{item.location}</span>
        </TimeAndLocationItem>
      </TimeAndLocationWrapper>

      <FavoriteIcon />
    </JobExtend>
  </LatestJobCardWrapper>
);
