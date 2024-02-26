import { getCandidateStatus, getCoverBackgroundColor } from '@/utils/common';
import {
  CandidateAvatarBackground,
  CandidateCardWrapper,
  CandidateContent,
  CandidateCover,
  CandidateFlex,
  CandidateJobName,
  CandidateNameWrapper,
  CandidateStatus,
  GoodCandidate,
  StatusAndGoodCandidate,
  UpdatedAndView
} from './style';
import { Resources } from '@/resources';
import Link from 'next/link';

const CandidateCard = ({ item, jobTypes }) => {
  const getJobName = id => jobTypes.find(i => i.id === id)?.name || id;
  const jobNames = item.job_types?.map(i => getJobName(i)).join(', ');

  const candidateStatus = getCandidateStatus(item.is_ready);

  const name = item.full_name.trim().split(' ');
  const firstLetter = name[name.length - 1].charAt(0);
  const bgColor = getCoverBackgroundColor(item.user_id);

  return (
    <CandidateCardWrapper>
      <CandidateFlex>
        <CandidateCover>
          {item.avatar ? (
            <img
              className="avatar"
              src={item.avatar}
              alt="avatar"
              width={64}
              height={64}
            />
          ) : (
            <CandidateAvatarBackground bgColor={bgColor}>
              <span>{firstLetter.toUpperCase()}</span>
            </CandidateAvatarBackground>
          )}

          <StatusAndGoodCandidate>
            {item.is_satisfied && (
              <GoodCandidate>
                <img
                  src="/icons/jobseeker-good-profile.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <span>Hồ sơ tốt</span>
              </GoodCandidate>
            )}

            {item.is_ready && (
              <CandidateStatus
                icon={candidateStatus.icon}
                color={candidateStatus.color}
              >
                <span className="icon" />
                <span className="name">{candidateStatus.name}</span>
              </CandidateStatus>
            )}
          </StatusAndGoodCandidate>
        </CandidateCover>

        <CandidateContent>
          <CandidateNameWrapper>
            <Link href={`${Resources.pages.candidates}/${item.user_id}`}>
              <span className="full-name">{item.full_name}</span>
            </Link>
          </CandidateNameWrapper>

          <UpdatedAndView updated={item.changed_at} view={item.view} />

          <CandidateJobName>
            <span className="icon" />
            <span className="title">{jobNames}</span>
          </CandidateJobName>
        </CandidateContent>
      </CandidateFlex>
    </CandidateCardWrapper>
  );
};

export default CandidateCard;
