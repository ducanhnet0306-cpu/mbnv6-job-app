import Link from 'next/link';
import {
  Content,
  Cover,
  DesktopWrapper,
  JobOverview,
  JobTitle,
  JobCardWrapper,
  RecruiterName,
  Salary,
  FavoriteIconWrapper,
  JobItemExtra,
  ExtraItem,
  Location
} from './style';
import { Resources } from '@/resources';
import { FavoriteClassifiedIcon } from '../favorite-icon';
import { Divider } from './style';

const CommonJobItem = ({ item, hasSplit }) => {
  let imgSrc = '';
  if (item.covers && item.covers.length > 0) {
    imgSrc = item.covers[0];
  } else {
    imgSrc =
      Resources.images.staticUrl + `/images/category-${item.category_id}.png`;
  }

  return (
    <>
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

            <RenderExtend className="pc-only" item={item} />
          </Content>
        </DesktopWrapper>

        <RenderExtend className="mobile-only" item={item} />
      </JobCardWrapper>

      {hasSplit && <Divider />}
    </>
  );
};

const RenderExtend = ({ item, className }) => (
  <JobItemExtra className={className}>
    <ExtraItem>
      <img src="/icons/clock.svg" width={16} height={16} />
      <span>{item.publish_display}</span>
    </ExtraItem>

    <Location>
      <img src="/icons/location.svg" width={16} height={16} />
      <span>{item.location}</span>
    </Location>

    <FavoriteIconWrapper>
      <FavoriteClassifiedIcon id={item.id} />
    </FavoriteIconWrapper>
  </JobItemExtra>
);

export default CommonJobItem;
