import { FavoriteClassifiedIcon } from "@/components/common";
import { Resources } from "@/resources";
import { device } from "@/styles/break-points";
import Link from "next/link";
import { css, styled } from "styled-components";

export const SpecialJobWrapper = styled.div`
  position: relative;
`;

export const SpecialJobBackground = styled.div`
  position: absolute;
  width: 1206px;
  height: 460px;
  left: -108px;
  border-radius: 40px;
  background-image: linear-gradient(var(--default), #6b9ff6);
  z-index: 0;

  ${device.down.lg`
    left: 0;
    border-radius: 0;
    width: 100%;
  `}
`;

export const SpecialJobContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 24px;
  z-index: 1;
  position: relative;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const SpecialJobTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;

  h2 {
    font-size: 40px;
    font-weight: 700;
    line-height: 46px;
    text-align: center;
    color: #fff;
  }

  ${device.down.lg`
    h2 {
      font-size: 28px;
      line-height: 42px;
    }
  `}
`;

export const SpecialJobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  border-radius: 32px;
  padding: 32px 8px;
  background-color: #74a1ed66;
  box-shadow: -2px -2px 10px 0px #ffffff85 inset;

  ${device.down.lg`
    padding: 32px 4px;
    border-radius: 0;
  `}
`;

export const SpecialJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  row-gap: 16px;
  column-gap: 8px;
`;

const disableButton = css`
  background-color: var(--bg-disabled);
  color: var(--text-disabled);
  cursor: not-allowed;
`;

export const SpecialJobViewMore = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: var(--default);
  color: #fff;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  ${props => props.disabled && disableButton};
`;

const JobCardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 188px;
  border-radius: 2px;
  border: solid 1px #ecedef;
  padding: 8px;
  background-color: #fff;
  position: relative;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    width: 172px;
    padding: 4px;
  `}
`;

const SpecialBadge = styled.span`
  position: absolute;
  z-index: 10;
  top: -1px;
  left: -1px;
  width: 69px;
  height: 20px;
  padding: 0 6px;
  display: flex;
  gap: 2px;
  align-items: center;
  background-image: url("/images/special-bg.png");
  background-repeat: no-repeat;

  span {
    font-size: 10px;
    font-weight: 700;
    line-height: 14px;
    color: #fff;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 5;
`;

const Cover = styled.div`
  position: relative;
  border: solid 1px;
  background-clip: padding-box;
  border-radius: 2px;
  width: 172px;
  height: 138px;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    margin: -1px;
    background-image: linear-gradient(#bf1d28, #ffc400);
    border-radius: inherit;
  }

  img.cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: relative;
    z-index: 3;
  }

  ${device.down.lg`
    width: 164px;
    height: 118px;
  `}
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const JobTitle = styled.div`
  font-size: 15px;
  line-height: 23px;

  a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 3;
  }

  ${device.down.lg`
    font-size: 13px;
    line-height: 21px;
  `}
`;

const RecruiterName = styled.span`
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  color: #808089;

  ${device.down.lg`
    font-size: 13px;
    line-height: 19.5px;
  `}
`;

const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
`;

const TimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 8px;
  white-space: nowrap;
  overflow: hidden;
`;

const TimeAndLocationItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  .icon {
    flex: 0 0 16px;
  }

  span {
    font-size: 13px;
    line-height: 20px;
  }
`;

export const SpecialJobItem = item => {
  let imgSrc = "";
  if (item.covers && item.covers.length > 0) {
    imgSrc = item.covers[0];
  } else {
    imgSrc =
      Resources.images.staticUrl + `/images/category-${item.category_id}.png`;
  }

  return (
    <JobCardWrapper>
      <SpecialBadge>
        <span>Nổi bật</span>
        <img src="/icons/special-job.svg" width={18} height={18} />
      </SpecialBadge>

      <Cover>
        <FavoriteIconWrapper>
          <FavoriteClassifiedIcon id={item.id} />
        </FavoriteIconWrapper>
        <img className="cover" src={imgSrc} alt="cover" />
      </Cover>

      <Content>
        <JobTitle>
          <Link href={item.url}>{item.title}</Link>
        </JobTitle>

        <RecruiterName>{item.recruiter_name}</RecruiterName>

        <Salary>{item.price_display}</Salary>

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
      </Content>
    </JobCardWrapper>
  );
};
