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
  BackgroundWrapper
} from './style';
import { FavoriteClassifiedIcon } from '../favorite-icon';
import { Divider } from './style';
import { ListingCover } from '../listing-cover';

const CommonJobItem = ({ item, hasSplit, categoryConfig }) => (
  <>
    <JobCardWrapper>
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
