import Link from 'next/link';
import {
  Content,
  CoverWrapper,
  DesktopWrapper,
  JobOverview,
  JobTitle,
  JobCardWrapper,
  RecruiterName,
  Salary,
  FavoriteIconWrapper,
  JobItemExtra,
  ExtraItem,
  Location,
  BackgroundWrapper,
  FlexStyle,
  ReadWrapper,
  Circle,
  Title
} from './style';
import { FavoriteClassifiedIcon } from '../favorite-icon';
import { Divider } from './style';
import { ListingCover } from '../listing-cover';

const CommonJobItem = ({
  item,
  categoryConfig,
  showIsRead,
  onTrackingGA,
  post_listing
}) => (
  <>
    <Divider />
    <JobCardWrapper onClick={() => onTrackingGA(item, post_listing)}>
      <FlexStyle>
        <DesktopWrapper>
          <BackgroundWrapper>
            <CoverWrapper>
              <ListingCover item={item} categoryConfig={categoryConfig} />
            </CoverWrapper>
          </BackgroundWrapper>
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
              <Salary>
                {item.price_display ? item.price_display : 'Thỏa thuận'}
              </Salary>
            </JobOverview>
            <RenderExtend className="pc-only" item={item} />
          </Content>
        </DesktopWrapper>
        <RenderExtend className="mobile-only" item={item} />

        {showIsRead && (
          <ReadWrapper>
            <Circle isRead={item.is_read} />
            <Title isRead={item.is_read}>
              {item.is_read
                ? 'Nhà tuyển dụng đã xem'
                : 'Nhà tuyển dụng chưa xem'}
            </Title>
          </ReadWrapper>
        )}
      </FlexStyle>
    </JobCardWrapper>
  </>
);

CommonJobItem.defaultProps = {
  onTrackingGA: () => void 0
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
