import React from 'react';
import {
  Badge,
  CandidateInfo,
  CandidateInfoWrapper,
  CandidateWrapper,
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

const RenderCandidatePCView = ({
  listRecruiter,
  imageDefault,
  getJobNameByJobId,
  rootDetail
}) => {
  return (
    <>
      {listRecruiter ? (
        listRecruiter.map(item => (
          <CandidateWrapper key={item.id} onClick={() => rootDetail(item.id)}>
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

            <ClassifiedWrapper>
              <IconClassified />
              <ClassifiedContent>
                <span className="mbn">Muaban.net - </span>
                <a href={item.classified_url}>{item.classified_title}</a>
              </ClassifiedContent>
            </ClassifiedWrapper>

            <JobWrapper>
              <span className="icon"></span>
              <span className="title">
                {getJobNameByJobId('job_types', item.job_types[0])}
              </span>
            </JobWrapper>

            <Status item={item} />
          </CandidateWrapper>
        ))
      ) : (
        <NoData />
      )}
    </>
  );
};

export default RenderCandidatePCView;
