import React, { useState } from 'react';
import {
  CandidatesListMobile,
  CandidatesListPC,
  CandidatesTabsWrapper,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';
import { useAppContext } from '@/context';
import { CandidatesMoreList } from '../../style';
import { Button, ButtonVariant } from '@/components/common/form';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import queryString from 'query-string';

const CandidatesApplied = ({ citiesConfig, jobConfig, data, classifiedId }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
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
              />
            ) : (
              <CandidatesListPC
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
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
