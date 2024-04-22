import React, { Fragment, useEffect, useState } from 'react';
import {
  CandidatesSuggestionItem,
  CandidatesTabsWrapper,
  ContentNotFound,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';
import { useAppContext } from '@/context';
import { CandidatesMoreList } from '../../style';
import { toastUnimplementFeature } from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import queryString from 'query-string';
import SuggestionCandidateInfo from './popup';
import ModalDetail from '@/components/candidates-listing/modal-detail';
import { recruiterServices, userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const defaultValue = {
  changed_at: 0,
  education: 0,
  experience: 0,
  gender: 0,
  is_ready: 0,
  is_satisfied: 0,
  job_contract_type: 0,
  job_types: 0,
  city_id: 0,
  district_id: 0,
  offset: 0,
  limit: 20
};

const CandidatesSuggestion = ({
  citiesConfig,
  jobConfig,
  data,
  classified,
  authorized
}) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();

  const [heart, setHeart] = useState({ index: 0, isHeart: false });

  const [modalDetail, setModalDetail] = useState(false);
  const [candidateSelected, setCandidateSelected] = useState();
  const [totalView, setTotalView] = useState();

  useEffect(() => {
    if (authorized) {
      getTotalView();
    }
  }, [authorized]);

  const getTotalView = async () => {
    const resp = await recruiterServices.getAvailableQuantity();
    if (resp.success) {
      setTotalView(resp.data.total);
    }
  };

  const onReload = () => {
    getTotalView();
    getAccount();
  };

  const getAccount = async () => {
    const resp = await userServices.getAccount();
    if (resp.success) {
      dispatch({
        type: userAction.SET_ACCOUNT,
        payload: { account: resp.data }
      });
    }
  };

  const handleSearch = () => {
    const params = {
      ...defaultValue,
      city_id: classified.city_id
    };

    router.push({
      pathname: Resources.pages.candidates,
      hash: queryString.stringify(params)
    });
  };

  const onHeart = (e, index) => {
    e.stopPropagation();
    // setHeart({
    //   index,
    //   isHeart: !heart.isHeart
    // });
    toastUnimplementFeature();
  };

  const clickMore = () => {
    const params = {
      ...defaultValue,
      city_id: classified.city_id,
      job_types: classified.job_types[0]
    };

    router.push({
      pathname: Resources.pages.candidates,
      hash: queryString.stringify(params)
    });
  };

  const handleModalDetail = () => {
    setModalDetail(!modalDetail);
  };

  const handelSelect = id => {
    setModalDetail(!modalDetail);
    setCandidateSelected(id);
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
        <TitleCandidatesTabs className="info">Kinh nghiệm</TitleCandidatesTabs>
        <TitleCandidatesTabs className="status">
          Trình độ học vấn
        </TitleCandidatesTabs>
      </TitleCandidatesTabsWrapper>

      {data?.length > 0 ? (
        <>
          {data.map((item, index) => (
            <Fragment key={item.id}>
              <CandidatesSuggestionItem
                item={item}
                isMobile={isMobile}
                index={index}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                onHeart={e => {
                  onHeart(e, index);
                }}
                heart={heart}
                setCandidateSelected={handelSelect}
              />
            </Fragment>
          ))}

          {modalDetail && (
            // <SuggestionCandidateInfo
            //   citiesConfig={citiesConfig}
            //   jobConfig={jobConfig}
            //   authorized={authorized}
            //   onClose={handleModalDetail}
            //   totalView={totalView}
            //   user_id={candidateSelected}
            //   onReload={onReload}
            // />

            <ModalDetail
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
              authorized={authorized}
              onClose={handleModalDetail}
              totalView={totalView}
              user_id={candidateSelected}
              onReload={onReload}
            />
          )}
        </>
      ) : (
        <ContentNotFound onClick={handleSearch} isMobile={isMobile} />
      )}
      {data?.length > 0 && (
        <CandidatesMoreList mobile={isMobile}>
          {!isMobile ? (
            <>
              <Button variant={ButtonVariant.ghost} onClick={clickMore}>
                <span>Hiển thị thêm hồ sơ</span>
                <img src="/icons/quick-view-blue.svg" alt="" />
              </Button>{' '}
            </>
          ) : (
            <button onClick={clickMore}>
              <span>Hiển thị thêm hồ sơ</span>
              <img src="/icons/quick-view-blue.svg" alt="" />
            </button>
          )}
        </CandidatesMoreList>
      )}
    </CandidatesTabsWrapper>
  );
};

export default CandidatesSuggestion;
