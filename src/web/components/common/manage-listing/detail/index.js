import React, { useEffect, useState } from 'react';
import {
  AppliedActionTitle,
  ButtonBack,
  ButtonsAction,
  ButtonsActionMobile,
  Info,
  ManageListingDetailApplied,
  ManageListingDetailContainer,
  ManageListingDetailInfo,
  ManageListingDetailPerformance,
  ManageListingDetailPosition
} from './style';
import Meta from '../../seo/meta';
import { useRouter } from 'next/router';
import { manageServices } from '@/services/manage-services';
import queryString from 'query-string';
import {
  InfoClassified,
  renderButtonsClassified,
  renderButtonsPopupClassified
} from '../list/style';
import { useAppContext } from '@/context';
import { AccountNavigator } from '@/components/account/style';
import PositionClassified from './position';
import ViewBoxClassified from './viewbox';
import StatusCandidate from './status';

const status = [
  { id: 1, label: 'Hồ sơ mới', total: 10, color: '#1A94FF' },
  { id: 2, label: 'Chờ liên hệ', total: 5, color: '#FFD400' },
  { id: 3, label: 'Đã liên hệ', total: 7, color: '#23A95D' },
  { id: 4, label: 'Không phù hợp', total: 3, color: '#B1B3B5' }
];

const ManageListingDetail = () => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const { id } = queryString.parse(location.hash, {
    parseNumbers: true
  });

  const [detail, setDetail] = useState({});
  const [classifiedTracking, setClassifiedTracking] = useState([]);
  const [totalApplied, setTotalApplied] = useState([]);

  //------------------Effects---------------------
  useEffect(() => {
    if (location.hash) {
      if (id) {
        getDetailClassified(id);
        getDetailClassifiedsTracking(id);
        getTotalApplied(id);
      }
    }
  }, [location.hash]);

  //------------------Functions---------------------
  const getDetailClassified = async id => {
    const resp = await manageServices.getClassifieds({
      classified_id: id
    });

    if (resp.success) {
      setDetail(resp.data[0]);
    }
  };

  const getDetailClassifiedsTracking = async id => {
    const resp = await manageServices.getClassifiedsTracking({
      classified_id: [id]
    });

    if (resp.success) {
      setClassifiedTracking(resp.data[0]);
    }
  };

  const getTotalApplied = async id => {
    const resp = await manageServices.getTotalApplied({ ids: [id] });

    if (resp.success) {
      setTotalApplied(resp.data);
    }
  };

  const fetchAfterAction = () => {
    getDetailClassified(id);
  };

  const onBack = () => {
    router.back();
  };

  const updateDataTracking = async id => {
    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setClassifiedTracking(resp.data[0]);
      }
    }, 5000);
  };

  return (
    <>
      <Meta title="Thống kê hiệu quả" />

      <AccountNavigator
        title="Thống kê hiệu quả"
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      <ManageListingDetailContainer>
        <ManageListingDetailInfo>
          {!isMobile && (
            <ButtonBack onClick={onBack}>
              <img src="/icons/chevron-left.svg" alt="" />
              <span>Quay lại</span>
            </ButtonBack>
          )}

          <Info>
            <InfoClassified item={detail} />

            {!isMobile && (
              <ButtonsAction>
                {renderButtonsClassified(
                  detail,
                  fetchAfterAction,
                  updateDataTracking
                )}
                {renderButtonsPopupClassified(detail, fetchAfterAction)}
              </ButtonsAction>
            )}
          </Info>
        </ManageListingDetailInfo>

        <ManageListingDetailPerformance>
          <ManageListingDetailPosition>
            <PositionClassified
              item={detail}
              data={classifiedTracking}
              getDetailClassifiedsTracking={getDetailClassifiedsTracking}
            />
          </ManageListingDetailPosition>

          <ManageListingDetailApplied>
            <AppliedActionTitle>Hoạt động tuyển dụng</AppliedActionTitle>

            <ViewBoxClassified
              dataBox1={totalApplied[0]?.apply_total}
              dataBox2={0}
              dataBox3={0}
              titleBox1="Lượt ứng tuyển"
              titleBox2="Lượt liên hệ"
              titleBox3="Tỉ lệ tương tác"
              titleTooltip="Dựa trên tỉ lệ giữa tổng lượt liên hệ và ứng tuyển so với lượt xem tin"
            />

            <StatusCandidate status={status} />
          </ManageListingDetailApplied>
        </ManageListingDetailPerformance>
      </ManageListingDetailContainer>

      {isMobile && (
        <ButtonsActionMobile>
          {renderButtonsClassified(
            detail,
            fetchAfterAction,
            updateDataTracking
          )}
          {renderButtonsPopupClassified(detail, fetchAfterAction)}
        </ButtonsActionMobile>
      )}
    </>
  );
};

export default ManageListingDetail;
