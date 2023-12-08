import Link from 'next/link';
import styled from 'styled-components';
import {
  Container,
  FavoriteClassifiedIcon,
  ListingCover
} from 'components/common';
import { device, size } from 'styles/break-points';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';

export const JobContainer = styled(Container)``;

export const ViewMoreWrapper = styled.div`
  align-self: center;
  margin-bottom: 8px;

  ${device.down.lg`
    margin: 16px 0 24px;
  `}
`;

export const JobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    gap: 0;
  `}
`;

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? '#B7EFC3' : '#DADCDF')};
  background-color: ${props => (props.isUrgent ? '#f2fbf6' : '#fff')};
  border-radius: 8px;
  padding: 16px;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  @media (max-width: ${size.lg}px) {
    border: none;
    border-radius: 0;

    &:hover {
      box-shadow: none;
    }
  }

  ${device.up.lg`
    width: 634px;
    height: 176px;
  `}
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const JobItemMain = styled.div`
  display: flex;
  gap: 8px;
`;

const JobItemCover = styled.div`
  width: 116px;
  height: 116px;
  border: ${props => (props.isUrgent ? 'solid 1px #dfe7eb' : 'none')};
  border-radius: 2px;

  ${device.down.lg`
    width: 86px;
    height: 86px;
    border: none;
  `}
`;

const JobItemDescription = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 2px;

  ${device.down.lg`
    gap: 0;
  `}
`;

const JobItemUrgentBadge = styled.div`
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
  background-image: url('/images/urgent-bg.png');
  background-repeat: no-repeat;
`;

const JobItemTitle = styled.span`
  font-size: 15px;
  line-height: 22.5px;

  a::after {
    content: '';
    position: absolute;
    inset: -1px; // border 1px.
    z-index: 5;
  }

  a > span {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;

    a::after {
      inset: 0;
    }
  `}
`;

const JobItemRecruiterName = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 21px;
  color: #64646d;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const JobItemSalary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  color: #d14200;
`;

const JobItemExtra = styled.div`
  display: flex;
  gap: 16px;

  ${device.down.lg`
    gap: 8px;
  `}
`;

const ExtraItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 13px;
    line-height: 20px;
    color: #64646d;
    white-space: nowrap;
  }
`;

const Location = styled(ExtraItem)`
  overflow: hidden;
  span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

const SplitLine = styled.div`
  height: 1px;
  background-color: #dadcdf;

  ${device.up.lg`
    display: none;
  `}
`;

export const JobItem = ({
  item,
  isUrgent,
  hasSplit,
  categoryConfig,
  onTrackingGA,
  post_listing
}) => (
  <>
    <JobItemWrapper
      isUrgent={isUrgent}
      onClick={() => onTrackingGA(item, post_listing)}
    >
      <JobItemContent>
        <JobItemMain>
          <JobItemCover isUrgent={isUrgent}>
            <ListingCover item={item} categoryConfig={categoryConfig} />
          </JobItemCover>

          <JobItemDescription>
            {isUrgent && (
              <JobItemUrgentBadge>
                <span>Tuyển gấp</span>
                <img src="/icons/urgent-job.svg" width={18} height={18} />
              </JobItemUrgentBadge>
            )}

            <JobItemTitle>
              <Link href={item.url}>
                <span>{item.title}</span>
              </Link>
            </JobItemTitle>

            <JobItemRecruiterName>
              {item.recruiter_verified && (
                <img src="/icons/check-blue.svg" width={16} height={16} />
              )}
              <span>{item.recruiter_name}</span>
            </JobItemRecruiterName>

            <JobItemSalary>{item.price_display}</JobItemSalary>
          </JobItemDescription>
        </JobItemMain>

        <JobItemExtra>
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
      </JobItemContent>
    </JobItemWrapper>

    {hasSplit && <SplitLine />}
  </>
);

const CreateCVWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  padding: 24px;
  border-radius: 4px;
  background-color: #fff;

  h2 {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    text-align: center;
  }

  p {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    text-align: center;
  }

  ${device.down.lg`
    margin: 8px 0;
  `}
`;

const CreateCVButton = styled.button`
  margin-top: 12px;
  width: 189px;
  height: 40px;
  padding: 8px 16px 8px 16px;
  border-radius: 8px;
  background-color: var(--default);

  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  text-align: center;
  color: #fff;
`;

export const QuickLinkCreateCV = () => {
  const router = useRouter();
  return (
    <CreateCVWrapper>
      <h2>{'"Có hồ sơ - Có việc làm"'}</h2>
      <p>Tạo hồ sơ ứng viên để tiếp cận được với hàng triệu nhà tuyển dụng.</p>
      <CreateCVButton
        onClick={() => {
          router.push(Resources.pages.createJobseeker);
        }}
      >
        Tạo hồ sơ
      </CreateCVButton>
    </CreateCVWrapper>
  );
};

export const SimilarWrapper = styled.div`
  background-color: var(--state-white);
  border-radius: 2px;

  h2.panel-title {
    margin: 16px 16px 0px 16px;
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
    color: var(--cement-darkest);
  }

  ${device.down.lg`
    padding: 16px 0px;

    h2.panel-title {
      padding: 0 8px;
      font-size: 18px;
      line-height: 27px;
    }
  `}
`;

export const SilimarList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const SortByWrapper = styled.div`
  padding: 16px;
  display: flex;
  flex-flow: row wrap;
  column-gap: 16px;
  row-gap: 8px;
  align-items: center;
  border-radius: 2px 2px 0 0;

  font-size: 15px;
  line-height: 22.5px;
  background-color: #fff;

  ${device.down.lg`
    padding: 12px 8px;
  `}
`;

export const SortByRadioWrapper = styled.div`
  display: flex;
  gap: 40px;
  align-items: center;

  ${device.down.lg`
    gap: 16px;
  `}
`;

const RadioWrapper = styled.label`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  font-size: 14px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const StyledRadio = styled.input.attrs({ type: 'radio' })`
  width: 24px;
  height: 24px;
  border: solid 1px;
  border-radius: 50%;
  border-color: ${props => (props.checked ? 'var(--default)' : '#dadcdf')};
  display: grid;
  place-content: center;
  cursor: pointer;

  &:checked:before {
    content: '';
    width: 14.4px;
    height: 14.4px;
    background: var(--default);
    border-radius: 50%;
  }

  ${device.down.lg`
    width: 20px;
    height: 20px;

    &:checked:before {
      width: 12px;
      height: 12px;
    }
  `}
`;

export const Radio = ({ id, label, value, checked, onCheck }) => (
  <RadioWrapper
    onClick={() => {
      if (!checked) {
        onCheck(value);
      }
    }}
  >
    <StyledRadio id={id} name={id} value={value} checked={checked} readOnly />
    {label}
  </RadioWrapper>
);

export const SpecialJobWrapper = styled.div`
  padding: 16px;
  background-color: #b4cffe66;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: solid 1px #6b9ff6;
  border-radius: 2px;

  ${device.down.lg`
    padding: 16px 8px;
    border-top: solid 1px;
    border-bottom: solid 1px;
    border-color: #6b9ff6;
    background-color: #b4cffe33;
    border-radius: 0;
  `}
`;

const SpecialJobItemWrapper = styled.div`
  position: relative;
  background-color: #fff;
  border-radius: 8px;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    border-radius: 2px;

    &:hover {
      box-shadow: none;
    }
  `}
`;

const SpecialJobBadge = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  z-index: 99;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 6px;
  width: 69px;
  background-image: url('/images/special-bg.png');
  background-repeat: no-repeat;

  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
`;

const SpecialJobContentWrapper = styled.div`
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    padding: 8px;
    gap: 4px;
  `}
`;

const SpecialJobContent = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const SpecialJobCoverContainer = styled.div`
  width: 160px;
  height: 124px;
  border-radius: 4px;
  position: relative;
  background: linear-gradient(180deg, #ffcc21 0%, #ffc400 71.55%);
  padding: 1px;

  ${device.down.lg`
    width: 101px;
    height: 101px;
    border-radius: 2px;
  `}
`;

const SpecialJobCover = styled.div`
  background-color: #fff;
  width: 100%;
  height: 100%;
  border-radius: inherit;
`;

const SpecialJobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 0;
  flex: 1;

  ${device.down.lg`
    padding: 4px;
    gap: 4px;
  `}
`;

const SpecialJobTitle = styled.span`
  font-size: 15px;
  line-height: 23px;

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 10;
  }

  a > span {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
`;

const SpecialJobCompany = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  font-size: 14px;
  line-height: 21px;
`;

const SpecialJobSalary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
`;

const SpecialJobTimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  margin-top: auto;
`;

const SpecialJobTimeAndLocationItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  font-size: 13px;
  line-height: 19.5px;
  color: #64646d;

  white-space: nowrap;

  &.location {
    overflow: hidden;
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
`;

const SpecialJobTimeAndLocation = item => (
  <>
    <SpecialJobTimeAndLocationItem className="time">
      <img src="/icons/clock.svg" width={16} height={16} />
      <span>{item.publish_display}</span>
    </SpecialJobTimeAndLocationItem>

    <SpecialJobTimeAndLocationItem className="location">
      <img src="/icons/location.svg" width={16} height={16} />
      <span>{item.location}</span>
    </SpecialJobTimeAndLocationItem>

    <SpecialJobFavoriteIconWrapper>
      <FavoriteClassifiedIcon id={item.id} />
    </SpecialJobFavoriteIconWrapper>
  </>
);

const SpecialJobFavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

export const SpecialJobItem = ({ item, categoryConfig, onTrackingGA }) => (
  <SpecialJobItemWrapper
    onClick={() => onTrackingGA(item, Constant.ga.post_list_name.special)}
  >
    <SpecialJobBadge>
      <span>Nổi bật</span>
      <img src="/icons/special-job.svg" width={18} height={18} />
    </SpecialJobBadge>

    <SpecialJobContentWrapper>
      <SpecialJobContent>
        <SpecialJobCoverContainer>
          <SpecialJobCover>
            <ListingCover item={item} categoryConfig={categoryConfig} />
          </SpecialJobCover>
        </SpecialJobCoverContainer>

        <SpecialJobDescription>
          <SpecialJobTitle>
            <Link href={item.url}>
              <span>{item.title}</span>
            </Link>
          </SpecialJobTitle>

          <SpecialJobCompany>
            {item.recruiter_verified && (
              <img src="/icons/check-blue.svg" width={16} height={16} />
            )}
            {item.recruiter_name}
          </SpecialJobCompany>

          <SpecialJobSalary>{item.price_display}</SpecialJobSalary>

          <SpecialJobTimeAndLocationWrapper className="pc-only">
            <SpecialJobTimeAndLocation {...item} />
          </SpecialJobTimeAndLocationWrapper>
        </SpecialJobDescription>
      </SpecialJobContent>

      <SpecialJobTimeAndLocationWrapper className="mobile-only">
        <SpecialJobTimeAndLocation {...item} />
      </SpecialJobTimeAndLocationWrapper>
    </SpecialJobContentWrapper>
  </SpecialJobItemWrapper>
);
