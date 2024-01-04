import Link from 'next/link';
import styled from 'styled-components';
import { FavoriteClassifiedIcon } from 'components/common';
import { device, size } from 'styles/break-points';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { Button, ButtonVariant } from '@/components/common/form';
import { useState } from 'react';

export const ViewMoreWrapper = styled.div`
  align-self: center;
  margin-bottom: 16px;

  ${device.down.lg`
    margin-bottom: 48px;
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

const JobItemTitle = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  position: relative;

  span {
    position: relative;
    z-index: 15;
  }

  a:hover {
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

  img {
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: 645px;
    text-overflow: ellipsis;
  }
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
            onMouseOver={() => setHasHoverEffect(false)}
            onMouseLeave={() => setHasHoverEffect(true)}
          >
            <Link href={item.url} target="_blank">
              <span>{item.title}</span>
            </Link>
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
