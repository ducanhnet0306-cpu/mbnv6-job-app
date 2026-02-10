import styled from 'styled-components';
import {
  BoxError,
  ClassifiedBadges,
  ClassifiedPerformance,
  ClassifiedStatus,
  InfoClassified,
  RenderButtonsClassified,
  RenderButtonsPopupClassified
} from '../style';
import { useEffect, useState } from 'react';
import { Constant, Resources } from '@/resources';
import { getClassifiedServiceIds } from '@/utils/common';

export const ManageListingListMobileContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  background-color: #fff;
`;

const ManageListingListMobileItemWrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  border-radius: 4px;
  box-shadow: 0px 1px 8px 0px #0000001f;
`;

const ButtonsAction = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: ${props => (props.isBetween ? 'space-between' : 'flex-end')};

  .button-wrapper {
    display: flex;
    gap: 8px;
    min-width: ${props => !props.isBetween && '304px'};
    justify-content: flex-end;
  }
`;

const ClassifiedFromMBNWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;

  span,
  a {
    font-family: Arial;
    font-size: 13px;
    line-height: 19.5px;
  }

  a {
    text-decoration: underline;
    text-underline-offset: 3px;
    color: var(--default);
    z-index: 5;
    width: fit-content;
  }
  .link {
    text-decoration: underline;
    text-underline-offset: 3px;
    color: var(--default);
    cursor: pointer;
  }
`;

export const ManageListingListMobileItem = ({
  item,
  classifiedTracking,
  fetchAfterAction,
  setSelectedClassified,
  dataTracking,
  updateDataTracking,
  setActiveHistory,
  setActiveServiceHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  categoryConfig,
  setWarningJobType,
  setLoading,
  setOpenPushService,
  dataHistoryPush,
  setDataHistoryPush,
  setOpenBenefit
}) => {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [showBenefit, setShowBenefit] = useState(true);

  useEffect(() => {
    if (Object.entries(dataTracking).length > 0) {
      if (classifiedTracking?.classified_id === dataTracking.classified_id) {
        setData(dataTracking);
      }
    } else {
      setData(classifiedTracking);
    }
  }, [dataTracking, classifiedTracking]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (data && data.is_updating && !data.is_interval && !isLoading) {
      setTimeout(() => {
        updateDataTracking(item.id);
      }, 5000);
    }
  }, [data, isLoading]);

  const serviceIds = getClassifiedServiceIds(item);

  const isCateDelete = item?.is_cate_delete || false;

  return (
    <ManageListingListMobileItemWrapper key={item.id}>
      <ClassifiedBadges serviceIds={serviceIds} />
      <ClassifiedStatus item={item} />

      <InfoClassified item={item} />
      {item.error_message && item.error_message?.includes('<li>') ? (
        <BoxError item={item} message={item.error_message} />
      ) : (
        <ClassifiedPerformance
          data={data}
          item={item}
          totalApplied={item.total_applies}
        />
      )}

      {!item.has_benefits && showBenefit && (
        <div className="flex gap-2 items-center rounded-lg border border-solid border-[#FFDD6A] bg-[#FFF7E2] p-2 relative">
          <img src={'/icons/24/loa.svg'} alt="" width={24} height={24} />
          <p className="text-[13px] text-[#222]">
            Tin đăng của bạn được hiển thị thêm 3 lý do ứng tuyển. Bổ sung nội
            dung{' '}
            <span
              className="underline text-[13px] text-[#003A9B] cursor-pointer"
              onClick={() => {
                setOpenBenefit(true);
                setSelectedClassified(item);
              }}
            >
              Tại đây
            </span>
          </p>

          <img
            src={'/icons/20/x-circle-gray.svg'}
            alt=""
            width={18}
            height={18}
            className="absolute top-[-8px] right-[-8px] cursor-pointer"
            onClick={() => setShowBenefit(false)}
          />
        </div>
      )}

      <ButtonsAction isBetween={item.source_id === Constant.sourceId.mbn}>
        {item.source_id === Constant.sourceId.mbn ? (
          <ClassifiedFromMBNWrapper>
            <span>
              Tin từ{' '}
              <img
                src="/images/logo-mbn.png"
                width={80}
                height={12}
                alt="logo MBN"
              />
            </span>

            {isCateDelete ? (
              <span className="link" onClick={() => setWarningJobType(true)}>
                Gia hạn tin
              </span>
            ) : (
              <a
                href={`${Resources.mbnPages.buyServiceJob(item.id)}`}
                target="_blank"
              >
                Gia hạn tin
              </a>
            )}
          </ClassifiedFromMBNWrapper>
        ) : (
          <div></div>
        )}

        <div className="button-wrapper">
          <RenderButtonsClassified
            item={item}
            fetchAfterAction={fetchAfterAction}
            updateDataTracking={updateDataTracking}
            setSelectedClassified={setSelectedClassified}
            setActiveHistory={setActiveHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
            categoryConfig={categoryConfig}
            setWarningJobType={setWarningJobType}
            setLoading={setLoading}
            setOpenPushService={setOpenPushService}
          />

          <RenderButtonsPopupClassified
            item={item}
            fetchAfterAction={fetchAfterAction}
            setActiveServiceHistory={setActiveServiceHistory}
            setSelectedClassified={setSelectedClassified}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
            setWarningJobType={setWarningJobType}
            dataHistoryPush={dataHistoryPush}
            setDataHistoryPush={setDataHistoryPush}
            setActiveHistory={setActiveHistory}
          />
        </div>
      </ButtonsAction>
    </ManageListingListMobileItemWrapper>
  );
};

export const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
