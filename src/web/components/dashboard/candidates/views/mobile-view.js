import React from 'react';
import {
  CandidateMobileViewItemWrapper,
  CandidateMobileViewWrapper
} from './style';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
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

const RenderCandidateMobileView = ({
  listRecruiter,
  imageDefault,
  getJobNameByJobId,
  rootDetail
}) => {
  return (
    <>
      <CandidateMobileViewWrapper>
        {listRecruiter ? (
          listRecruiter.map(item => (
            <CandidateMobileViewItemWrapper
              key={item.id}
              onClick={() => rootDetail(item.id)}
            >
              <CandidateInfoWrapper>
                <ImageWrapper>
                  <img src={imageDefault} alt="" />
                </ImageWrapper>

                <CandidateInfo>
                  <FullName>{item.full_name}</FullName>
                  <Badge item={item} />
                  <RenderDate item={item} />
                </CandidateInfo>
              </CandidateInfoWrapper>

              <JobWrapper>
                <span className="icon"></span>
                <span className="title">
                  {getJobNameByJobId('job_types', item.job_types[0])}
                </span>
              </JobWrapper>

              <LineHR />

              <ClassifiedWrapper>
                <IconClassified />
                <ClassifiedContent>
                  <span>Muaban.net - </span>
                  <a href={item.classified_url}>{item.classified_title}</a>
                </ClassifiedContent>
              </ClassifiedWrapper>

              <Status item={item} />
            </CandidateMobileViewItemWrapper>
          ))
        ) : (
          <NoData />
        )}
      </CandidateMobileViewWrapper>
    </>
  );
};

export default RenderCandidateMobileView;
