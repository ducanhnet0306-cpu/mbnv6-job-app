import { useEffect, useState } from 'react';
import {
  AppliedActionTitle,
  ButtonBack,
  ButtonsAction,
  ButtonsActionMobile,
  FlexRow,
  Info,
  Loading,
  ManageListingDetailApplied,
  ManageListingDetailCandidates,
  ManageListingDetailContainer,
  ManageListingDetailInfo,
  ManageListingDetailPerformance,
  ManageListingDetailPosition,
  TabsTitle,
  TabsWrapper
} from './style';
import Meta from '../../seo/meta';
import { useRouter } from 'next/router';
import { manageServices } from '@/services/manage-services';
import queryString from 'query-string';
import {
  ClassifiedTitle,
  ConfirmBox,
  InfoClassifiedDetailListing,
  PopupHistory,
  PopupServiceHistory,
  PopupSucceed,
  RenderButtonsClassified,
  RenderButtonsPopupClassified
} from '../list/style';
import { useAppContext } from '@/context';
import { AccountNavigator } from '@/components/account/style';
import PositionClassified from './position';
import ViewBoxClassified from './viewbox';
import StatusCandidate from './status';
import CandidatesApplied from './candidates-applied';
import CandidatesSuggestion from './candidates-suggestion';
import {
  categoryServices,
  commonServices,
  jobServices,
  jobseekerServices
} from '@/services';
import { toast } from 'react-toastify';
import { Constant } from '@/resources';
import { Resources } from '@/resources';
import { PopupDescribe, PopupPushAuto } from '../push-popup';

import dynamic from 'next/dynamic';
const ModalWarningJob = dynamic(
  () => import('../list/modal/modal-warning-job'),
  {
    ssr: false
  }
);

const status = [
  { id: 1, label: 'Hồ sơ mới', color: '#1A94FF', total: 0 },
  { id: 2, label: 'Chờ liên hệ', color: '#FFD400', total: 0 },
  { id: 3, label: 'Đã liên hệ', color: '#23A95D', total: 0 },
  { id: 4, label: 'Không phù hợp', color: '#B1B3B5', total: 0 }
];

const defaultLimitCandidates = 8;
const defaultLimitCandidatesMobile = 4;

const defaultConfirmBox = {
  image: '',
  title: '',
  onConfirm: () => {}
};

const ManageListingDetail = ({ citiesConfig }) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { authorized, self }
    },
    dispatch
  } = useAppContext();

  const hash = queryString.parse(location.hash, { parseNumbers: true });
  const { id } = hash;

  const [detail, setDetail] = useState({});
  const [loadingDetail, setLoadingDetail] = useState(true);
  const [classifiedTracking, setClassifiedTracking] = useState([]);
  const [loadingClassifiedTracking, setLoadingClassifiedTracking] =
    useState(true);
  const [statusClassified, setStatusClassified] = useState([]);
  const [activeTab, setActiveTab] = useState('tab1');
  const [appliedCandidates, setAppliedCandidates] = useState([]);
  const [jobConfig, setJobConfig] = useState({});
  const [suggestionCandidates, setSuggestionCandidates] = useState([]);
  const [activePushAuto, setActivePushAuto] = useState(false);
  const [activeDescribe, setActiveDescribe] = useState(false);
  const [activeHistory, setActiveHistory] = useState(false);
  const [activeServiceHistory, setActiveServiceHistory] = useState(false);
  const [dataDescribe, setDataDescribe] = useState({});
  const [isBuySucceed, setIsBuySucceed] = useState(false);
  const [isOpenConfirmBox, setIsOpenConfirmBox] = useState(false);
  const [infoConfirmBox, setInfoConfirmBox] = useState(defaultConfirmBox);
  const [activeTabHistory, setActiveTabHistory] = useState('waiting_push');
  const [warningJobType, setWarningJobType] = useState(false);

  const [categoryConfig, setCategoryConfig] = useState(null);
  //------------------Effects---------------------
  useEffect(() => {
    if (location.hash) {
      if (id) {
        getDetailClassified(id);
        getDetailClassifiedsTracking(id);
        getStatusClassified(id);
        getAppliedCandidates(id);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (
      authorized &&
      location.hash &&
      detail &&
      Object.keys(detail).length > 0
    ) {
      const hash = queryString.parse(location.hash, { parseNumbers: true });
      const { classified_id, action, payment_success } = hash;

      // Nạp tiền thành công cần mở lại popup đẩy tin.
      if (classified_id && action && payment_success === 1) {
        toast.success('Nạp tiền thành công, tiếp tục chọn để mua dịch vụ');

        openModalUpJob(detail.id, action);

        delete hash.action;
        delete hash.classified_id;
        delete hash.payment_success;

        router.replace({
          pathname: router.pathname,
          hash: queryString.stringify(hash)
        });
      }
    }
  }, [authorized, location.hash, detail]);

  useEffect(() => {
    if (Object.keys(detail).length > 0) {
      getSuggestionCandidates(detail);
    }
  }, [detail]);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

  useEffect(() => {
    getCategoryConfig();
  }, []);

  //------------------Functions---------------------

  const openModalUpJob = async (classified_id, action) => {
    if (action === 'push_auto') {
      setActivePushAuto(true);
    } else {
      pushClassified(classified_id);
    }
  };

  const pushClassified = async id => {
    const resp = await manageServices.pushClassified({ id: id });

    if (resp.success) {
      if (resp.data.is_popup) {
        setDataDescribe(resp.data);
        setActiveDescribe(true);
      } else {
        setActiveDescribe(false);
      }
    }
  };

  const getDetailClassified = async id => {
    const resp = await manageServices.getClassifieds({
      classified_id: id,
      site_id: Constant.siteId
    });

    if (resp.success && resp.data?.length > 0) {
      setDetail(resp.data[0]);
    } else {
      toast.error('Không tìm thấy tin đăng');
    }
    setLoadingDetail(false);
  };

  const getDetailClassifiedsTracking = async id => {
    const resp = await manageServices.getClassifiedsTracking({
      classified_id: [id]
    });

    if (resp.success) {
      setClassifiedTracking(resp.data[0]);
    }
    setLoadingClassifiedTracking(false);
  };

  const getAppliedCandidates = async id => {
    const resp = await jobServices.getAppliedCandidates({
      classified_id: id,
      limit: defaultLimitCandidates,
      site_id: Constant.siteId
    });

    if (resp.success) {
      setAppliedCandidates(resp.data.items);
    }
  };

  const getStatusClassified = async id => {
    const resp = await manageServices.getStatusByClassifiedId(id);

    if (resp.success) {
      setStatusClassified(resp.data);
    }
  };

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getCategoryConfig = async () => {
    const resp = await categoryServices.getConfig();
    if (resp.success) {
      setCategoryConfig(resp.data);
    }
  };

  const fetchAfterAction = () => {
    getDetailClassified(id);
  };

  const onBack = () => {
    if (history.length === 1) {
      router.push(Resources.pages.manageListing);
    } else {
      router.back();
    }
  };

  const updateDataTracking = async id => {
    setClassifiedTracking({
      ...classifiedTracking,
      is_updating: true,
      message: 'Đang cập nhật vị trí tin đăng'
    });

    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setClassifiedTracking(resp.data[0]);
      }
    }, 5000);
  };

  /** Up now job hiện tại đang bị bất đồng bộ is_updating,
   * cần check theo data.sort để biết trạng thái update position. */
  const updateDataTrackingUpNow = id => {
    setClassifiedTracking({
      ...classifiedTracking,
      is_updating: true,
      message: 'Đang cập nhật vị trí tin đăng',
      is_interval: true
    });

    setTimeout(() => {
      let count = 1;
      const iid = setInterval(async () => {
        if (count > Constant.maxGetTracking) {
          clearInterval(iid);
        } else {
          const resp = await manageServices.getClassifiedsTracking({
            classified_id: [id]
          });

          if (resp.success && resp.data && resp.data[0]) {
            const data = resp.data[0];

            if (data.sort !== classifiedTracking.sort) {
              setClassifiedTracking(data);
              clearInterval(iid);
            }
          }
          count++;
        }
      }, Constant.trackingIntervals);
    }, 3000);
  };

  const handleTabs = tab => {
    if (tab === 'tab1') {
      setActiveTab('tab1');
    } else if (tab === 'tab2') {
      setActiveTab('tab2');
    }
  };

  const getSuggestionCandidates = async detail => {
    const limit = !isMobile
      ? defaultLimitCandidates
      : defaultLimitCandidatesMobile;
    const resp = await jobseekerServices.getJobSeekers({
      city_id: detail.city_id,
      limit: limit,
      job_types: detail.job_types[0]
    });

    if (resp.success) {
      setSuggestionCandidates(resp.data.items);
    }
  };

  const onReload = () => {
    getDetailClassified(id);
  };

  const fetchAfterChangeStatus = id => {
    getAppliedCandidates(id);
  };

  if (loadingDetail) {
    return (
      <Loading>
        <div className="block-spinner"></div>
      </Loading>
    );
  }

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
            <ClassifiedTitle href={detail.url} target="_blank">
              {detail.title}
            </ClassifiedTitle>

            <FlexRow>
              <InfoClassifiedDetailListing item={detail} isShowExpired={true} />

              {!isMobile && (
                <ButtonsAction>
                  <RenderButtonsClassified
                    item={detail}
                    fetchAfterAction={fetchAfterAction}
                    updateDataTracking={updateDataTracking}
                    activePushAuto={activePushAuto}
                    setActivePushAuto={setActivePushAuto}
                    activeDescribe={activeDescribe}
                    setActiveDescribe={setActiveDescribe}
                    dataDescribe={dataDescribe}
                    setDataDescribe={setDataDescribe}
                    setActiveHistory={setActiveHistory}
                    setIsOpenConfirmBox={setIsOpenConfirmBox}
                    setInfoConfirmBox={setInfoConfirmBox}
                    categoryConfig={categoryConfig}
                    setWarningJobType={setWarningJobType}
                  />

                  <RenderButtonsPopupClassified
                    item={detail}
                    fetchAfterAction={fetchAfterAction}
                    setActiveServiceHistory={setActiveServiceHistory}
                    setIsOpenConfirmBox={setIsOpenConfirmBox}
                    setInfoConfirmBox={setInfoConfirmBox}
                    setWarningJobType={setWarningJobType}
                  />
                </ButtonsAction>
              )}
            </FlexRow>
          </Info>
        </ManageListingDetailInfo>

        <ManageListingDetailPerformance>
          <ManageListingDetailPosition>
            <PositionClassified
              item={detail}
              data={classifiedTracking}
              getDetailClassifiedsTracking={getDetailClassifiedsTracking}
              loading={loadingClassifiedTracking}
            />
          </ManageListingDetailPosition>

          <ManageListingDetailApplied>
            <AppliedActionTitle>Hoạt động tuyển dụng</AppliedActionTitle>

            <ViewBoxClassified
              dataBox1={detail.total_applies}
              dataBox2={detail.total_contacts}
              dataBox3={detail.interact_ratio}
              titleBox1="Lượt ứng tuyển"
              titleBox2="Lượt liên hệ"
              titleBox3="Tỉ lệ tương tác"
              titleTooltip="Dựa trên tỉ lệ giữa tổng lượt liên hệ và ứng tuyển so với lượt xem tin"
            />

            <StatusCandidate
              status={status}
              statusClassified={statusClassified}
            />
          </ManageListingDetailApplied>
        </ManageListingDetailPerformance>

        <ManageListingDetailCandidates>
          <TabsWrapper>
            <TabsTitle
              className={activeTab === 'tab1' && 'active'}
              onClick={() => handleTabs('tab1')}
            >
              <span>Người ứng tuyển</span>
            </TabsTitle>
            <TabsTitle
              className={activeTab === 'tab2' && 'active'}
              onClick={() => handleTabs('tab2')}
            >
              <span>Gợi ý ứng viên</span> <img src="/icons/star.svg" alt="" />
            </TabsTitle>
          </TabsWrapper>

          {activeTab === 'tab1' ? (
            <CandidatesApplied
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
              data={appliedCandidates}
              classifiedId={id}
              self={self}
              isMobile={isMobile}
              dispatch={dispatch}
              fetchAfterChangeStatus={fetchAfterChangeStatus}
              activeTab={activeTab}
            />
          ) : activeTab === 'tab2' ? (
            <CandidatesSuggestion
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
              data={suggestionCandidates}
              classified={detail}
              authorized={authorized}
            />
          ) : (
            <></>
          )}
        </ManageListingDetailCandidates>
      </ManageListingDetailContainer>

      {isMobile && (
        <ButtonsActionMobile>
          <RenderButtonsClassified
            item={detail}
            fetchAfterAction={fetchAfterAction}
            updateDataTracking={updateDataTracking}
            activePushAuto={activePushAuto}
            setActivePushAuto={setActivePushAuto}
            activeDescribe={activeDescribe}
            setActiveDescribe={setActiveDescribe}
            dataDescribe={dataDescribe}
            setDataDescribe={setDataDescribe}
            setActiveHistory={setActiveHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
            setWarningJobType={setWarningJobType}
          />
        </ButtonsActionMobile>
      )}

      {activePushAuto && (
        <PopupPushAuto
          open={activePushAuto}
          setOpen={setActivePushAuto}
          classified={detail}
          updateDataTracking={updateDataTracking}
          setIsBuySucceed={isSuccess => {
            if (isSuccess) {
              onReload();
            }
            setIsBuySucceed(isSuccess);
          }}
          setActiveTab={setActiveTabHistory}
          categoryConfig={categoryConfig}
        />
      )}

      {activeDescribe && (
        <PopupDescribe
          activeDescribe={activeDescribe}
          setActiveDescribe={setActiveDescribe}
          dataDescribe={dataDescribe}
          classified={detail}
          updateDataTracking={updateDataTrackingUpNow}
          setIsBuySucceed={isSuccess => {
            if (isSuccess) {
              onReload();
            }
            setIsBuySucceed(isSuccess);
          }}
          setActiveTab={setActiveTabHistory}
          categoryConfig={categoryConfig}
        />
      )}

      {isBuySucceed && (
        <PopupSucceed
          open={isBuySucceed}
          setOpen={setIsBuySucceed}
          setActiveHistory={setActiveHistory}
        />
      )}

      {activeHistory && (
        <PopupHistory
          open={activeHistory}
          setOpen={setActiveHistory}
          classified={detail}
          activeTab={activeTabHistory}
          setActiveTab={setActiveTabHistory}
        />
      )}

      {activeServiceHistory && (
        <PopupServiceHistory
          open={activeServiceHistory}
          setOpen={setActiveServiceHistory}
          classified={detail}
        />
      )}

      {isOpenConfirmBox && (
        <ConfirmBox
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          image={infoConfirmBox.image}
          title={infoConfirmBox.title}
          onConfirm={infoConfirmBox.onConfirm}
        />
      )}

      {warningJobType && (
        <ModalWarningJob
          visible={warningJobType}
          onCancel={() => setWarningJobType(false)}
        />
      )}
    </>
  );
};

export default ManageListingDetail;
