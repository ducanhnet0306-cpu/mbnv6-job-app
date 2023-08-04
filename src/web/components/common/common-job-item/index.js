import Link from "next/link";
import {
  Content,
  Cover,
  DesktopWrapper,
  FavoriteIcon,
  JobExtend,
  JobOverview,
  JobTitle,
  JobCardWrapper,
  RecruiterName,
  Salary,
  TimeAndLocationItem,
  TimeAndLocationWrapper
} from "./style";
import BackgroundImageStatic from "../background-image";
import { Resources } from "@/resources";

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
    </JobCardWrapper>
  );
};

export default CommonJobItem;
