import Link from 'next/link';
import {
  Content,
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
  FlexStyle,
  ReadWrapper,
  Circle,
  Title
} from './style';
import { FavoriteClassifiedIcon } from '../favorite-icon';

const CommonJobItem = ({
  item,
  categoryConfig,
  showIsRead,
  onTrackingGA,
  post_listing
}) => (
  <>
    <JobCardWrapper onClick={() => onTrackingGA(item, post_listing)}>
      <FlexStyle>
        <DesktopWrapper>
          <Content>
            <JobOverview>
              <RecruiterName>
                {item.company_name ? (
                  <>
                    {item.company_image && (
                      <img
                        src={item.company_image}
                        width={32}
                        height={32}
                        alt=""
                      />
                    )}

                    <span>{item.company_name}</span>
                  </>
                ) : (
                  <span>Nhà tuyển dụng cá nhân</span>
                )}
              </RecruiterName>

              <JobTitle>
                <Link href={item.url}>{item.title}</Link>
              </JobTitle>

              <Salary>
                {item.price_display ? item.price_display : 'Thỏa thuận'}
              </Salary>
            </JobOverview>
            <RenderExtend item={item} />
          </Content>
        </DesktopWrapper>
        {/* <RenderExtend className="mobile-only" item={item} /> */}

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
      <img src="/icons/clock.svg" width={16} height={16} alt="clock" />
      <span>{item.publish_display}</span>
    </ExtraItem>

    <Location>
      <img src="/icons/location.svg" width={16} height={16} alt="location" />
      <span>{item.location}</span>
    </Location>

    <FavoriteIconWrapper>
      <FavoriteClassifiedIcon id={item.id} />
    </FavoriteIconWrapper>
  </JobItemExtra>
);

export default CommonJobItem;
