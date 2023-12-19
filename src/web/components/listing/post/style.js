import Link from 'next/link';
import styled from 'styled-components';
import { FavoriteClassifiedIcon } from 'components/common';
import { device, size } from 'styles/break-points';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { getSpecialListingDefaultCover } from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { useState } from 'react';

export const JobContainer = styled.div`
  max-width: 749px;
  width: 100%;
`;

export const ViewMoreWrapper = styled.div`
  align-self: center;
  margin-bottom: 24px;

  ${device.down.lg`
    margin: 0;
  `}
`;

export const JobListingContainer = styled.div`
  background-color: #fff;
  display: flex;
  padding-top: 8px;
`;

export const JobListing = styled.div`
  width: 100%;
  max-width: ${props => (props.showDetail ? '428px' : '100%')};

  ${device.down.lg`
    max-width: 100vw;
  `}
`;

export const JobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 2px;
  background-color: #fff;
  padding: 0 16px;

  ${device.down.lg`
    border: none;
    border-radius: 0;
    padding: 24px 16px;
  `}
`;

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? '#23A95D' : '#ECEDEF')};
  background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
  border-radius: 4px;
  padding: 16px;
  max-height: 149px;

  &.active {
    border: solid 1px var(--default);
  }

  &:hover:not(.active) {
    cursor: pointer;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  &.has-over-effect:hover {
    .quick-view {
      display: block;
    }
  }

  @media (max-width: ${size.lg}px) {
    padding: 12px;
    max-height: 155px;

    &:hover {
      box-shadow: none !important;

      .quick-view {
        display: none !important;
      }
    }
  }
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const JobItemDescription = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 4px;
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

const JobItemTitle = styled(Link)`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  position: relative;
  z-index: 15;

  &:hover {
    text-decoration: underline;
  }

  ${device.down.lg`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: wrap;
  `}
`;

const JobItemSalary = styled.div`
  height: 24px;
  display: flex;
  justify-content: space-between;

  .quick-view {
    display: none;
  }

  span.salary {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: ${props => (props.isUrgent ? '#187741' : '#d14200')};

    &::after {
      position: absolute;
      z-index: 10;
      content: '';
      inset: -1px;
    }
  }

  button {
    padding-right: 4px;
  }

  ${device.down.lg`
    height: 21px;

    span.salary {
      line-height: 21px;
      font-size: 14px;
      color: #187741;
    }
  `}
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

const JobCompany = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--gray70);
  height: 32px;

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: 645px;
    text-overflow: ellipsis;
  }

  ${device.down.lg`
    span {
      max-width: unset;
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: unset;
    }
  `}
`;

export const JobItem = ({
  item,
  isUrgent,
  post_listing,
  onClick,
  isActive
}) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const getWrapperClasses = () => {
    const classNames = [];

    if (isActive) {
      classNames.push('active');
    }

    if (!isActive && hasHoverEffect) {
      classNames.push('has-over-effect');
    }

    return classNames.join(' ');
  };

  return (
    <JobItemWrapper
      id={item.id}
      className={getWrapperClasses()}
      isUrgent={isUrgent}
    >
      <JobItemContent>
        {isActive && <ActiveBorder />}

        {isUrgent && (
          <JobItemUrgentBadge>
            <span>Tuyển gấp</span>
            <img src="/icons/urgent-job.svg" width={18} height={18} alt="" />
          </JobItemUrgentBadge>
        )}

        <JobCompany>
          {item.company_name ? (
            <>
              {item.company_image && (
                <img
                  src={item.company_image}
                  alt="Company avatar"
                  width={32}
                  height={32}
                />
              )}
              <span>{item.company_name}</span>
            </>
          ) : (
            <span>Nhà tuyển dụng cá nhân</span>
          )}
        </JobCompany>

        <JobItemDescription>
          <JobItemTitle
            href={item.url}
            target="_blank"
            onMouseOver={() => setHasHoverEffect(false)}
            onMouseLeave={() => setHasHoverEffect(true)}
          >
            {item.title}
          </JobItemTitle>

          <JobItemSalary
            isUrgent={isUrgent}
            className={isActive ? 'active' : ''}
          >
            <span
              className="salary"
              onClick={() => onClick(item, post_listing)}
            >
              {item.price_display}
            </span>

            <div className="quick-view">
              <Button desktopSize="small" variant={ButtonVariant.outline}>
                <span>Xem nhanh</span>
                <img
                  alt=""
                  src="/icons/quick-view.svg"
                  width={16}
                  height={16}
                />
              </Button>
            </div>
          </JobItemSalary>

          <JobItemExtra>
            <ExtraItem>
              <img src="/icons/clock.svg" width={16} height={16} alt="" />
              <span>{item.publish_display}</span>
            </ExtraItem>

            <Location>
              <img src="/icons/location.svg" width={16} height={16} alt="" />
              <span>{item.location}</span>
            </Location>

            <FavoriteIconWrapper
              onMouseOver={() => setHasHoverEffect(false)}
              onMouseLeave={() => setHasHoverEffect(true)}
            >
              <FavoriteClassifiedIcon id={item.id} />
            </FavoriteIconWrapper>
          </JobItemExtra>
        </JobItemDescription>

        {isActive && <ActiveRectangle />}
      </JobItemContent>
    </JobItemWrapper>
  );
};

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
    padding: 0 16px 8px;
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #000;
  }

  ${device.down.lg`
    h2.panel-title {
      padding: 8px 16px;
      font-size: 18px;
      line-height: 27px;
    }
  `}
`;

export const SilimarList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px;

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
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 2px;
  background-color: #fff;

  ${device.down.lg`
    border: none;
    border-radius: 0;
  `}
`;

const SpecialJobItemWrapper = styled.div`
  position: relative;
  background-color: #fff;
  border-radius: 8px;
  border: solid 1px var(--gray30);
  overflow: hidden;
  display: flex;
  gap: 16px;
  height: 136px;

  .quick-view {
    display: none;
  }

  &:hover {
    cursor: pointer;
    box-shadow: 0px 4px 8px 0px #00000029;
  }

  &.has-over-effect:hover {
    .quick-view {
      display: block;
    }
  }

  ${device.down.lg`
    flex-direction: column;
    height: 371px;
    border: none;
    box-shadow: 0px 4px 8px 0px #00000029;

    &:hover, &.has-over-effect:hover {
      .quick-view {
        display: none;
      }
    }
  `}
`;

const SpecialJobBadge = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 6px;
  width: 75px;
  height: 22px;
  background-image: url('/images/listing-special-bg.png');
  background-repeat: no-repeat;

  font-size: 12px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;

  ${device.down.lg`
    width: 92px;
    height: 22px;
    left: 0;
    bottom: 12px;
    top: unset;
    background-image: url('/images/listing-special-bg-mobile.png');
  `}
`;

const SpecialJobCoverContainer = styled.div`
  width: 242px;
  height: 136px;
  flex: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${device.down.lg`
    width: 100%;
    height: 184px;
  `}
`;

const SpecialJobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 12px;
  margin: 6px 0;
  max-width: 459px;
  flex: 1;

  ${device.down.lg`
    padding: 0 12px;
    margin: 0;
    flex: none;
  `}
`;

const SpecialJobTitle = styled(Link)`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  position: relative;
  z-index: 15;

  &:hover {
    text-decoration: underline;
  }
`;

const SpecialJobCompany = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--gray70);
  height: 32px;

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: 332px;
    text-overflow: ellipsis;
  }

  ${device.down.lg`
    span {
      max-width: unset;
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: unset;
    }
  `}
`;

const SpecialJobSalary = styled.div`
  flex: none;
  height: 24px;
  display: flex;
  justify-content: space-between;

  span.salary {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: var(--default);

    &::after {
      position: absolute;
      z-index: 10;
      content: '';
      inset: -1px;
    }
  }

  button {
    width: unset;
    padding-right: 4px;
  }
`;

const SpecialJobTimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  margin-top: auto;

  ${device.down.lg`
    margin-top: unset;
  `}
`;

const SpecialJobTimeAndLocationItem = styled.div`
  display: flex;
  gap: 2px;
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

const SpecialJobFavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

const DefaultCoverWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 8px 12px;
  background-color: ${props => props.bgColor};
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .job-types {
    font-size: 13px;
    font-weight: 700;
    line-height: 20px;
  }

  .company {
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
  }

  .salary {
    margin-top: auto;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
  }

  @media (max-width: ${size.lg}px) {
    padding: 16px;

    .job-types {
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    .company {
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
    }

    .salary {
      margin-top: auto;
      font-size: 20px;
      font-weight: 700;
      line-height: 30px;
    }
  }
`;

const DefaultCover = ({ item, jobConfig, bgColor }) => {
  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id =>
    jobConfig?.job_types?.find(i => i.id === id)?.name || '';

  return (
    <DefaultCoverWrapper bgColor={bgColor}>
      <span className="job-types">{getJobNames(item.job_types)}</span>
      {item.company_name && (
        <span className="company">{item.company_name}</span>
      )}
      <span className="salary">{item.price_display}</span>
    </DefaultCoverWrapper>
  );
};

const ShrinkSpecialJobItemWrapper = styled.div`
  border-radius: 4px;
  border: solid 1px #a1d6e7;
  position: relative;
  background-color: #fff;

  .quick-view {
    display: none;
  }

  &.active {
    border: solid 1px var(--default);
  }

  &:hover:not(.active) {
    cursor: pointer;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  &.has-over-effect:hover {
    .quick-view {
      display: block;
    }
  }

  ${device.down.lg`
    &:hover {
      box-shadow: none;
    }
  `}
`;

const ShrinkSpecialJobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
`;

const ActiveBorder = styled.div`
  left: 0;
  top: 4px;
  position: absolute;
  width: 4px;
  height: calc(100% - 8px);
  background-color: var(--default);
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
`;

const ActiveRectangle = styled.div`
  position: absolute;
  right: -10px;
  top: calc(50% - 5px);
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-left: 10px solid var(--default);
  border-bottom: 5px solid transparent;
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

const ShrinkSpecialCovers = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px;
`;

const DefaultShrinkCover = styled.div`
  width: 113px;
  height: 64px;
  background-color: #ecedef;
  border-radius: 8px;
  display: flex;
`;

const DefaultCoverImg = styled.img`
  margin: auto;
  width: 63px;
  height: 63px;
  object-fit: none;
  content: url('/images/thumbnail-desktop.png');
  object-position: ${props =>
    `-${props.position?.x}px -${props.position?.y}px`};
`;

const ShrinkCover = styled.img`
  width: 113.33px;
  height: 63.75px;
  object-fit: cover;
  border-radius: 2px;
`;

const AvailableImageCount = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000;
  margin: auto;
`;

/** Special job item bị co lại (khi mở detail sidebar). */
export const ShrinkSpecialJobItem = ({
  item,
  onClick,
  isActive,
  categoryConfig
}) => {
  const covers = item.covers || [];

  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const getWrapperClasses = () => {
    const classNames = [];

    if (isActive) {
      classNames.push('active');
    }

    if (!isActive && hasHoverEffect) {
      classNames.push('has-over-effect');
    }

    return classNames.join(' ');
  };

  return (
    <ShrinkSpecialJobItemWrapper className={getWrapperClasses()}>
      {isActive && <ActiveBorder />}

      <SpecialJobBadge>
        <img src="/icons/special-job.svg" width={18} height={18} alt="" />
        <span>Nổi bật</span>
      </SpecialJobBadge>

      <div>
        <ShrinkSpecialJobDescription>
          <SpecialJobCompany>
            {item.company_name ? (
              <>
                {item.company_image && (
                  <img
                    src={item.company_image}
                    alt="Company avatar"
                    width={32}
                    height={32}
                  />
                )}
                <span>{item.company_name}</span>
              </>
            ) : (
              <span>Nhà tuyển dụng cá nhân</span>
            )}
          </SpecialJobCompany>

          <SpecialJobTitle
            href={item.url}
            target="_blank"
            onMouseOver={() => setHasHoverEffect(false)}
            onMouseLeave={() => setHasHoverEffect(true)}
          >
            {item.title}
          </SpecialJobTitle>

          <SpecialJobSalary>
            <span className="salary" onClick={() => onClick(item)}>
              {item.price_display}
            </span>

            <div className="quick-view">
              <Button desktopSize="small" variant={ButtonVariant.outline}>
                <span>Xem nhanh</span>
                <img
                  alt=""
                  src="/icons/quick-view.svg"
                  width={16}
                  height={16}
                />
              </Button>
            </div>
          </SpecialJobSalary>

          <SpecialJobTimeAndLocationWrapper>
            <SpecialJobTimeAndLocationItem className="location">
              <img src="/icons/location.svg" width={16} height={16} alt="" />
              <span>{item.location}</span>
            </SpecialJobTimeAndLocationItem>

            <SpecialJobTimeAndLocationItem className="time">
              <img src="/icons/clock.svg" width={16} height={16} alt="" />
              <span>{item.publish_display}</span>
            </SpecialJobTimeAndLocationItem>

            <SpecialJobFavoriteIconWrapper
              onMouseOver={() => setHasHoverEffect(false)}
              onMouseLeave={() => setHasHoverEffect(true)}
            >
              <FavoriteClassifiedIcon id={item.id} />
            </SpecialJobFavoriteIconWrapper>
          </SpecialJobTimeAndLocationWrapper>
        </ShrinkSpecialJobDescription>
      </div>

      <Divider />

      <ShrinkSpecialCovers>
        {covers.length > 0 ? (
          <>
            <ShrinkCover src={covers[0]} alt="" />

            {item.total_images > 1 && (
              <DefaultShrinkCover>
                <AvailableImageCount>
                  +{item.total_images - 1}
                </AvailableImageCount>
              </DefaultShrinkCover>
            )}
          </>
        ) : (
          <DefaultShrinkCover>
            <DefaultCoverImg
              alt="Cover"
              position={getSpecialListingDefaultCover(item, categoryConfig)}
            />
          </DefaultShrinkCover>
        )}
      </ShrinkSpecialCovers>

      {isActive && <ActiveRectangle />}
    </ShrinkSpecialJobItemWrapper>
  );
};

export const SpecialWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 2px;
  background-color: #fff;
  padding: 0 16px 16px;

  ${device.down.lg`
    border: none;
    border-radius: 0;
    gap: 24px;
    padding: 0 16px 24px;
  `}
`;

export const SpecialJobItem = ({
  item,
  jobConfig,
  onClick,
  defaultBgColor
}) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const getWrapperClasses = () => {
    const classNames = [];

    if (hasHoverEffect) {
      classNames.push('has-over-effect');
    }

    return classNames.join(' ');
  };

  return (
    <SpecialJobItemWrapper className={getWrapperClasses()}>
      <SpecialJobBadge>
        <img src="/icons/special-job.svg" width={18} height={18} alt="" />
        <span>Nổi bật</span>
      </SpecialJobBadge>

      <SpecialJobCoverContainer>
        {item.covers?.length > 0 ? (
          <img src={item.covers[0]} alt={item.title} />
        ) : (
          <DefaultCover
            item={item}
            jobConfig={jobConfig}
            bgColor={defaultBgColor}
          />
        )}
      </SpecialJobCoverContainer>

      <SpecialJobDescription>
        <SpecialJobCompany>
          {item.company_name ? (
            <>
              {company_image && (
                <img
                  src={item.company_image}
                  alt="Company avatar"
                  width={32}
                  height={32}
                />
              )}
              <span>{item.company_name}</span>
            </>
          ) : (
            <span>Nhà tuyển dụng cá nhân</span>
          )}
        </SpecialJobCompany>

        <SpecialJobTitle
          href={item.url}
          target="_blank"
          onMouseOver={() => setHasHoverEffect(false)}
          onMouseLeave={() => setHasHoverEffect(true)}
        >
          {item.title}
        </SpecialJobTitle>

        <SpecialJobSalary>
          <span className="salary" onClick={() => onClick(item)}>
            {item.price_display}
          </span>

          <div className="quick-view">
            <Button desktopSize="small" variant={ButtonVariant.outline}>
              <span>Xem nhanh</span>
              <img alt="" src="/icons/quick-view.svg" width={16} height={16} />
            </Button>
          </div>
        </SpecialJobSalary>

        <SpecialJobTimeAndLocationWrapper>
          <SpecialJobTimeAndLocationItem className="location">
            <img src="/icons/location.svg" width={16} height={16} alt="" />
            <span>{item.location}</span>
          </SpecialJobTimeAndLocationItem>

          <SpecialJobTimeAndLocationItem className="time">
            <img src="/icons/clock.svg" width={16} height={16} alt="" />
            <span>{item.publish_display}</span>
          </SpecialJobTimeAndLocationItem>

          <SpecialJobFavoriteIconWrapper
            onMouseOver={() => setHasHoverEffect(false)}
            onMouseLeave={() => setHasHoverEffect(true)}
          >
            <FavoriteClassifiedIcon id={item.id} />
          </SpecialJobFavoriteIconWrapper>
        </SpecialJobTimeAndLocationWrapper>
      </SpecialJobDescription>
    </SpecialJobItemWrapper>
  );
};
