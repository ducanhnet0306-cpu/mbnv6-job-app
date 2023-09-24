import { FavoriteCandidateIcon } from '@/components/common';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { toVnDate } from '@/utils/common';
import Link from 'next/link';
import { createRef, useEffect, useState } from 'react';
import { styled } from 'styled-components';

export const PotentialCandidateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  border: solid 1px #dfe7eb;
  padding: 16px 0 24px 0;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
    border-left: none;
    border-right: none;
  `}
`;

export const PotentialCandidateListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const PotentialCandidateTitle = styled.h2`
  padding: 0 16px;
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 24px;
  line-height: 32px;

  ${device.down.lg`
    padding: 16px;
    border-bottom: solid 1px #e5e5e5;
  `}
`;

export const PotentialCandidateList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  padding: 0 8px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 0;
  `}
`;

const PotentialCandidateCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(50% - 8px);
  padding: 16px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
  position: relative;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    flex-direction: column;
    padding: 12px;
    border: 0;
    border-bottom: solid 1px #e5e5e5;
    width: 100%;
    height: 153px;

    &:hover {
      box-shadow: none;
    }
  `}
`;

const Cover = styled.div`
  width: 118px;
  height: 118px;
  position: relative;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 4px;
  }

  ${device.down.lg`
    width: 86px;
    height: 86px;
    img {
      border-radius: 2px;
    }
  `}
`;

const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 0 0 4px 4px;
  background-color: var(--default);
  padding: 2px;

  position: absolute;
  bottom: 0;
  width: 100%;

  font-size: 14px;
  line-height: 21px;
  color: #fff;

  ${device.down.lg`
    gap: 2px;
    font-size: 12px;
    line-height: 18px;
  `}
`;

const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  a {
    font-size: 15px;
    line-height: 23px;
    color: #010203;
  }

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 1;
  }

  ${device.down.lg`
    a {
      font-size: 14px;
      line-height: 21px;
    }

    a::after {
      inset: 0 0 -1px 0;
    }
  `}
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 2;
`;

const DetailWrapper = styled.div`
  display: flex;
  gap: 4px;

  font-size: 13px;
  font-weight: 400;
  line-height: 20px;

  .label {
    color: #64646d;
  }

  .value {
    color: #000000;
  }
`;

const Detail = ({ label, value }) => (
  <DetailWrapper>
    <span className="label">{label}:</span>
    <span className="value">{value}</span>
  </DetailWrapper>
);

const Age = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  ${device.down.lg`
    gap: 12px;
    line-height: 20px;
  `}
`;

const JobTypesWrapper = styled.div`
  display: flex;
  gap: ${props => props.gap}px;
  flex-wrap: wrap;

  font-size: 13px;
  font-weight: 400;
  line-height: 20px;

  .label {
    color: #64646d;
  }
`;

const JobTypeItem = styled.span`
  padding: 0 8px;
  border-radius: 4px;
  height: ${props => props.height}px;
  background-color: #ecedef;
  white-space: nowrap;
`;

const LocatonDesktop = styled.div`
  margin-top: auto;
`;

const LocationWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Location = ({ location, user_id }) => (
  <LocationWrapper>
    <Detail label="Địa điểm" value={location} />

    <FavoriteIconWrapper>
      <FavoriteCandidateIcon id={user_id} />
    </FavoriteIconWrapper>
  </LocationWrapper>
);

const JobTypeConfig = {
  maxItem: 5,
  maxRow: 2,
  itemHeight: 20,
  itemGap: 4
};

const maxJobTypeHeight =
  JobTypeConfig.itemHeight * JobTypeConfig.maxRow + JobTypeConfig.itemGap;

export const PotentialCandidateItem = ({ item, jobTypes, citiesConfig }) => {
  const [location, setLocation] = useState([]);
  const [jobTags, setJobTags] = useState([]);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    if (jobTypes && item.job_types) {
      const jobs = item.job_types?.map(i => getJobItem(i)) || [];
      setJobTags(jobs.slice(0, JobTypeConfig.maxItem));
      setOverflow(jobs.length > JobTypeConfig.maxItem);
    }
  }, [item.job_types, jobTypes]);

  useEffect(() => {
    if (citiesConfig) {
      setLocation(getCityName(item.city_id));
    }
  }, [item, citiesConfig]);

  useEffect(() => {
    if (jobTypesRef.current && jobTags.length > 0) {
      const jobTypeInput = jobTypesRef.current;
      const { offsetHeight: height } = jobTypeInput;
      // Khi overflow thì xóa bớt 1 tag.
      if (height > maxJobTypeHeight) {
        setOverflow(true);
        setJobTags(s => s.splice(0, jobTags.length - 1));
      }
    }
  }, [jobTags]);

  const getCityName = id => citiesConfig[id]?.name || id;
  const getJobItem = id => jobTypes.find(i => i.id === id);
  const jobTypesRef = createRef(null);

  return (
    <PotentialCandidateCardWrapper>
      <DesktopWrapper>
        <Cover>
          <img
            className="avatar"
            src={item.avatar || Resources.images.defaultAvatar}
            alt="avatar"
          />

          <GoodCandidateBadge>
            <img src="/icons/good-candidate.svg" width={16} height={16} />
            <span>Hồ sơ tốt</span>
          </GoodCandidateBadge>
        </Cover>

        <Content>
          <CandidateNameWrapper>
            <Link href={`${Resources.pages.candidates}/${item.user_id}`}>
              <span className="full-name">{item.full_name}</span>
            </Link>
          </CandidateNameWrapper>

          <JobTypesWrapper ref={jobTypesRef} gap={JobTypeConfig.itemGap}>
            <span className="label">Ngành nghề:</span>
            {jobTags.map(job => (
              <JobTypeItem key={job.id} height={JobTypeConfig.itemHeight}>
                {job.name}
              </JobTypeItem>
            ))}
            {overflow && (
              <JobTypeItem height={JobTypeConfig.itemHeight}>...</JobTypeItem>
            )}
          </JobTypesWrapper>

          <Age>
            <Detail label="Tuổi" value={item.age} />
            {'-'}
            <Detail label="Ngày cập nhật" value={toVnDate(item.changed_at)} />
          </Age>

          <LocatonDesktop className="pc-only">
            <Location location={location} user_id={item.user_id} />
          </LocatonDesktop>
        </Content>
      </DesktopWrapper>

      <div className="mobile-only">
        <Location location={location} user_id={item.user_id} />
      </div>
    </PotentialCandidateCardWrapper>
  );
};
