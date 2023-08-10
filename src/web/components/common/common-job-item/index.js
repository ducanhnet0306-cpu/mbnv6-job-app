import Link from "next/link";
import {
  Content,
  Cover,
  DesktopWrapper,
  JobExtend,
  JobOverview,
  JobTitle,
  JobCardWrapper,
  RecruiterName,
  Salary,
  TimeAndLocationItem,
  TimeAndLocationWrapper,
  FavoriteIconWrapper
} from "./style";
import { Resources } from "@/resources";
import { FavoriteClassifiedIcon } from "../favorite-icon";

const CommonJobItem = item => {
  let imgSrc = "";
  if (item.covers && item.covers.length > 0) {
    imgSrc = item.covers[0];
  } else {
    imgSrc =
      Resources.images.staticUrl +
      `/images/default/category-${item.category_id}.png`;
  }

  return (
    <JobCardWrapper>
      <DesktopWrapper>
        <Cover>
          <img src={imgSrc} alt="picture" />
        </Cover>

        <Content>
          <JobOverview>
            <JobTitle>
              <Link href={item.url}>{item.title}</Link>
            </JobTitle>
            <RecruiterName>
              {item.recruiter_verified && (
                <img src="/icons/check-blue.svg" width={16} height={16} />
              )}
              <span>{item.recruiter_name}</span>
            </RecruiterName>
            <Salary>{item.price_display}</Salary>
          </JobOverview>

          <RenderExtend className="only-desktop" item={item} />
        </Content>
      </DesktopWrapper>

      <RenderExtend className="only-mobile" item={item} />
    </JobCardWrapper>
  );
};

const RenderExtend = ({ item, className }) => (
  <JobExtend className={className}>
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
    <FavoriteIconWrapper>
      <FavoriteClassifiedIcon id={item.id} />
    </FavoriteIconWrapper>
  </JobExtend>
);

export default CommonJobItem;
