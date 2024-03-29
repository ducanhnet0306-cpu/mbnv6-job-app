import React, { useEffect, useState } from 'react';
import {
  CandidatesListMobile,
  CandidatesListPC,
  CandidatesTabsWrapper,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';
import { CandidatesMoreList } from '../../style';
import { Button, ButtonVariant } from '@/components/common/form';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import queryString from 'query-string';
import { jobServices } from '@/services';
import { toast } from 'react-toastify';

const CandidatesApplied = ({
  citiesConfig,
  jobConfig,
  data,
  classifiedId,
  self,
  isMobile,
  fetchAfterChangeStatus
}) => {
  const router = useRouter();

  const clickMore = () => {
    const params = {
      classified_id: classifiedId,
      page: 1,
      site_id: 3,
      limit: 20
    };
    router.push({
      pathname: Resources.pages.appliedCandidates,
      search: queryString.stringify(params)
    });
  };

  const updateStatus = async (statusId, recruiterId, jobSeekerId) => {
    const params = {
      id: jobSeekerId,
      recruiter_id: recruiterId,
      status_id: statusId
    };

    const resp = await jobServices.updateStatus(params);

    if (resp.success) {
      toast.success('Đã thay đổi trạng thái hồ sơ.');
      fetchAfterChangeStatus(classifiedId);
    }
  };

  return (
    <CandidatesTabsWrapper>
      <TitleCandidatesTabsWrapper>
        <TitleCandidatesTabs className="candidate">
          Ứng viên
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="job-types">
          Ngành nghề
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="info">
          Thông tin liên hệ
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="status">Trạng thái</TitleCandidatesTabs>
      </TitleCandidatesTabsWrapper>

      {data &&
        data.map(item => (
          <>
            {isMobile ? (
              <CandidatesListMobile
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                self={self}
                updateStatus={updateStatus}
              />
            ) : (
              <CandidatesListPC
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                self={self}
                updateStatus={updateStatus}
              />
            )}
          </>
        ))}

      {data?.length > 0 && (
        <CandidatesMoreList mobile={isMobile}>
          {!isMobile ? (
            <>
              <Button variant={ButtonVariant.ghost} onClick={clickMore}>
                <span>Tất cả hồ sơ</span>
                <img src="/icons/quick-view-blue.svg" alt="" />
              </Button>{' '}
            </>
          ) : (
            <button onClick={clickMore}>
              <span>Tất cả hồ sơ</span>
              <img src="/icons/quick-view-blue.svg" alt="" />
            </button>
          )}
        </CandidatesMoreList>
      )}
    </CandidatesTabsWrapper>
  );
};

export default CandidatesApplied;
