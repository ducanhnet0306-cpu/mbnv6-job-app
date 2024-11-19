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
  Title,
  Wrapper,
  JobTitleWrapper,
  TitleUrgent
} from './style';
import { FavoriteClassifiedIcon } from '../favorite-icon';
import Image from 'next/image';
import { isPostingUrgent } from '@/utils/common';

const defaultLogo = '/images/post/default-logo-business.png';

const CommonJobItem = ({
  item,
  categoryConfig,
  showIsRead,
  onTrackingGA,
  post_listing
}) => {
  const isUrgent = isPostingUrgent(item);
  return (
    <Wrapper>
      <JobCardWrapper
        isUrgent={isUrgent}
        onClick={() => onTrackingGA(item, post_listing)}
      >
        <FlexStyle>
          <DesktopWrapper>
            <Content>
              <JobOverview>
                <RecruiterName isUrgent={isUrgent}>
                  <Image
                    src={item.company_image || defaultLogo}
                    layout="fill"
                    alt=""
                  />
                </RecruiterName>

                <JobTitleWrapper>
                  <JobTitle>
                    <Link href={item.url}>{item.title}</Link>
                  </JobTitle>

                  <span className="company-name">{item.company_name}</span>
                </JobTitleWrapper>
              </JobOverview>
              <Salary>
                {item.price_display ? item.price_display : 'Thỏa thuận'}
              </Salary>
              <RenderExtend item={item} />
            </Content>
          </DesktopWrapper>
          {/* <RenderExtend className="mobile-only" item={item} /> */}
        </FlexStyle>
        {isUrgent && (
          <TitleUrgent>
            <span>Tuyển gấp</span>

            <Image
              src="/icons/urgent-job-v2.svg"
              width={14}
              height={16}
              alt=""
            />
          </TitleUrgent>
        )}
      </JobCardWrapper>

      {showIsRead && (
        <ReadWrapper>
          <Circle isRead={item.is_read} />
          <Title isRead={item.is_read}>
            {item.is_read ? 'Nhà tuyển dụng đã xem' : 'Nhà tuyển dụng chưa xem'}
          </Title>
        </ReadWrapper>
      )}
    </Wrapper>
  );
};

CommonJobItem.defaultProps = {
  onTrackingGA: () => void 0
};

const RenderExtend = ({ item, className }) => (
  <JobItemExtra className={className}>
    <Location>
      <img
        src="/icons/16/location-black.svg"
        width={16}
        height={16}
        alt="location"
      />
      <span>{item.location}</span>
    </Location>
    <ExtraItem>
      <img src="/icons/16/clock-black.svg" width={16} height={16} alt="clock" />
      <span>{item.publish_display}</span>
    </ExtraItem>

    {/* <FavoriteIconWrapper>
      <FavoriteClassifiedIcon id={item.id} />
    </FavoriteIconWrapper> */}
  </JobItemExtra>
);

export default CommonJobItem;
