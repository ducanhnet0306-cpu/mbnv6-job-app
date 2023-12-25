import { FavoriteCandidateIcon } from '@/components/common';
import { Resources } from '@/resources';
import { device, size } from '@/styles/break-points';
import {
  getCandidateStatus,
  getCoverBackgroundColor,
  numberWithDots,
  toVnDate
} from '@/utils/common';
import { useEffect, useMemo } from 'react';
import styled from 'styled-components';

export const ListingTitleWrapper = styled.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  flex-flow: row wrap;
  gap: 6px;

  ${device.down.lg`
    padding: 0 8px;
  `}

  h2 {
    font-size: 18px;
    line-height: 27px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    font-weight: 700;
    color: var(--cement-darkest);
  }
`;

export const CandidateListingWrapper = styled.div`
  padding: 16px;
  background-color: #fff;
  border-radius: 4px;

  display: ${props => (props.show ? 'block' : 'none')};

  ${device.down.lg`
    padding: 0;
    padding-bottom: 8px;
    border-radius: 0;
    border-left: none;
    border-right: none;
  `}
`;

export const StyledCandidateListing = styled.div`
  display: flex;
  gap: 24px;
  position: relative;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const SimilarTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  color: #000;
  margin-bottom: 16px;

  ${device.down.lg`
    padding: 8px 12px 0 12px;
    margin-bottom: 0;
  `}
`;

export const CandidateListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 420px;

  ${device.down.lg`
    gap: 8px;
    width: 100%;
  `}
`;

const TotalView = styled.div`
  font-size: 14px;
  line-height: 21px;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 4px;

  .buy-view {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #d93843;
    cursor: pointer;
    text-decoration: underline;
  }

  .available {
    display: flex;
    gap: 8px;
    color: #084ab9;

    span {
      font-weight: 700;
    }
  }

  .need-buy {
    display: flex;
    gap: 8px;

    .title {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: var(--default);
    }
  }

  ${device.down.md`
    margin-top: 16px;
  `}
`;

export const TitleCandidate = styled.div`
  font-size: 18px;
  font-weight: 400;
  line-height: 32px;
  color: #212325;
`;

export const CandidateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 0;
    margin: 0px 12px 16px 12px;
  `}
`;

const CandidateCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 400px;
  padding: 12px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
  position: relative;
  cursor: pointer;

  ${device.up.lg`
    &.active {
      border: solid 1px var(--default);
      border-left-width: 2px;
    }
  `}

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
  flex-direction: column;
    padding: 8px;
    width: 100%;
    height: 144px;
    margin: 16px 0 0 0;
  `}
`;

export const Cover = styled.div`
  flex: none;
  width: 100px;
  height: 100px;
  position: relative;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }

  ${device.down.lg`
    width: 80px;
    height: 80px;
    img {
      border-radius: 4px;
    }
  `}
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  overflow: hidden;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;

  span.full-name {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #000;

    width: 220px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;

    &::after {
      content: '';
      position: absolute;
      inset: -1px; // border 1.
      z-index: 1;
    }
  }

  @media (max-width: ${size.lg}px) {
    span.full-name {
      font-size: 14px;
      line-height: 21px;

      &::after {
        inset: 0;
      }
    }
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 5;
`;

const JobStatus = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

const LocationAndUpdatedWrapper = styled.div`
  display: flex;
  gap: 32px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    font-size: 13px;
    line-height: 20px;
    color: var(--gray70);
  }

  ${device.down.lg`
    span {
      line-height: 18px;
    }
  `}
`;

const JobName = styled.div`
  display: flex;
  gap: 4px;
  height: 40px;

  .icon {
    min-width: 16px;
    height: 16px;
    background: url('/icons/potential-candidate-job.svg') center no-repeat;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  ${device.down.lg`
    height: 36px;
    .title {
      font-size: 12px;
      line-height: 18px;
    }
  `}
`;

const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
`;

const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 1px 8px;
  left: 7px;
  border-radius: 8px;
  background: #084ab9a6;
  position: absolute;
  bottom: 4px;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #fff;

    ${device.down.md`
      font-size: 10px;
    `}
  }

  ${device.down.lg`
    gap: 2px;
    padding: 1px 5px;
    left: 6px;
  `}
`;

const AvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 100%;
  height: 100%;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;

  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }
`;

const UpdatedAndView = ({ updated, view }) => (
  <LocationAndUpdatedWrapper>
    {updated && (
      <Item>
        <img alt="updated" src="/icons/potential-candidate-time.svg" />
        <span>{toVnDate(updated)}</span>
      </Item>
    )}

    <Item>
      <img alt="updated" src="/icons/eye-fill.svg" />
      <span>{numberWithDots(view || 0)} lượt xem</span>
    </Item>
  </LocationAndUpdatedWrapper>
);

export const CandidateItem = ({
  item,
  citiesConfig,
  jobTypes,
  openDetail,
  selected,
  setBgColor
}) => {
  const getJobName = id => jobTypes?.find(ele => ele.id == id)?.name;
  const jobsName = item.job_types?.map(i => getJobName(i)).join(', ');
  const candidateStatus = getCandidateStatus(item.is_ready);

  const name = item.full_name.trim().split(' ');
  //Lấy chữ cuối của Tên (name.length - 1)
  const firstLetter = name[name.length - 1].charAt(0);

  const bgColor = useMemo(() => getCoverBackgroundColor(), []);

  return (
    <>
      <CandidateCardWrapper className={selected ? 'active' : ''}>
        <DesktopWrapper>
          <Cover>
            {item.avatar ? (
              <img className="avatar" src={item.avatar} alt="avatar" />
            ) : (
              <AvatarBackground bgColor={bgColor}>
                <span>{firstLetter.toUpperCase()}</span>
              </AvatarBackground>
            )}

            {item.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" width={16} height={16} />
                <span>Hồ sơ tốt</span>
              </GoodCandidateBadge>
            )}
          </Cover>

          <Content>
            <CandidateNameWrapper>
              <span
                className="full-name"
                onClick={() => openDetail(item, bgColor)}
              >
                {item.full_name}
              </span>

              <FavoriteIconWrapper>
                <FavoriteCandidateIcon id={item.user_id} />
              </FavoriteIconWrapper>
            </CandidateNameWrapper>

            {item.is_ready && (
              <JobStatus
                icon={candidateStatus.icon}
                color={candidateStatus.color}
              >
                <span className="icon" />
                <span className="name">{candidateStatus.name}</span>
              </JobStatus>
            )}

            <UpdatedAndView updated={item.changed_at} view={item.view} />

            <div className="pc-only">
              <JobName>
                <span className="icon" />
                <span className="title">{jobsName}</span>
              </JobName>
            </div>
          </Content>
        </DesktopWrapper>

        <div className="mobile-only">
          <JobName>
            <span className="icon" />
            <span className="title">{jobsName}</span>
          </JobName>
        </div>
      </CandidateCardWrapper>
    </>
  );
};

export const CandidateTotalView = ({ onBuyView, totalView }) => {
  return (
    <TotalView>
      <img src="/icons/view-icon.svg" height={20} width={20} />
      {totalView > 0 ? (
        <div className="available">
          <div>
            Bạn còn <span>{totalView} lượt </span>xem hồ sơ
          </div>
        </div>
      ) : (
        <div className="need-buy">
          <span className="title">Hết lượt xem hồ sơ</span>
        </div>
      )}

      {' - '}
      <span className="buy-view" onClick={onBuyView}>
        Mua ngay
      </span>
    </TotalView>
  );
};

export const ListingCandidateImage = styled.div`
  flex: 1;
  position: sticky;
  top: 112px;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 112px;

  ${device.down.lg`
    display: none;
  `}
`;
