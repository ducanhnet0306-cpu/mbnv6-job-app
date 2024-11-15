import React from 'react';
import {
  CandidateMobileViewItemWrapper,
  CandidateMobileViewWrapper,
  CandidatesContent,
  CandidatesWrapper,
  GoodCandidateBadge
} from './style';
import {
  Badge,
  CandidateInfo,
  CandidateInfoWrapper,
  ClassifiedContent,
  ClassifiedWrapper,
  FullName,
  IconClassified,
  ImageWrapper,
  JobWrapper,
  RenderDate,
  Status
} from '../style';
import NoData from '../no-data';
import Link from 'next/link';
import {
  getCandidateCoverLetter,
  getCandidatesLocation,
  getCoverBackgroundColor
} from '@/utils/common';
import { LineHR } from '@/components/common';
import { AvatarBackground } from '@/components/candidates-listing/sidebar-detail/style';
import DashboardCandidatesSkeleton from '../skeleton';

const MobileItem = ({ onClickItem, citiesConfig, getJobNames, item }) => {
  const bgColor = getCoverBackgroundColor(item.user_id);

  return (
    <CandidateMobileViewItemWrapper
      key={item.id}
      onClick={e => onClickItem(e, item)}
    >
      <CandidateInfoWrapper>
        <ImageWrapper>
          {item.avatar ? (
            <img className="avatar" src={item.avatar} alt="avatar" />
          ) : (
            <AvatarBackground bgColor={bgColor}>
              <span>{getCandidateCoverLetter(item.full_name)}</span>
            </AvatarBackground>
          )}

          {item?.is_satisfied && (
            <GoodCandidateBadge>
              <img src="/icons/good-candidate.svg" alt="" />
              <span className="name">Hồ sơ tốt</span>
            </GoodCandidateBadge>
          )}
        </ImageWrapper>

        <CandidateInfo>
          <FullName>{item.full_name}</FullName>
          <Badge item={item} />
          <RenderDate
            item={item}
            location={getCandidatesLocation(item.locations, citiesConfig)}
          />
        </CandidateInfo>
      </CandidateInfoWrapper>

      <JobWrapper>
        <span className="icon"></span>
        <span className="title">{getJobNames(item.job_types)}</span>
      </JobWrapper>

      <LineHR />

      {item.classified_url ? (
        <ClassifiedWrapper>
          <IconClassified />
          <ClassifiedContent>
            <span className="mbn">Muaban.net - </span>
            <Link href={item.classified_url}>{item.classified_title}</Link>
          </ClassifiedContent>
        </ClassifiedWrapper>
      ) : (
        <CandidatesWrapper>
          <IconClassified />
          <CandidatesContent>Hồ sơ từ vieclam.net</CandidatesContent>
        </CandidatesWrapper>
      )}

      <Status item={item} />
    </CandidateMobileViewItemWrapper>
  );
};

const RenderCandidateMobileView = ({
  listRecruiter,
  getJobNames,
  rootDetail,
  citiesConfig,
  trackingClassified,
  trackingSelectCandidate,
  loading
}) => {
  const onClickItem = (e, item) => {
    if (e.target?.tagName?.toLocaleLowerCase() !== 'a') {
      trackingSelectCandidate(item);
      rootDetail(item.id);
    } else {
      trackingClassified(item);
    }
  };

  if (loading) {
    return (
      <CandidateMobileViewWrapper>
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <DashboardCandidatesSkeleton key={index} />
          ))}
      </CandidateMobileViewWrapper>
    );
  }

  return (
    <>
      <CandidateMobileViewWrapper>
        {listRecruiter && listRecruiter.length > 0 ? (
          listRecruiter.map(item => (
            <MobileItem
              key={item.id}
              item={item}
              citiesConfig={citiesConfig}
              getJobNames={getJobNames}
              onClickItem={onClickItem}
            />
          ))
        ) : (
          <NoData />
        )}
      </CandidateMobileViewWrapper>
    </>
  );
};

export default RenderCandidateMobileView;
