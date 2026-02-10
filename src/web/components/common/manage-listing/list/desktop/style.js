import styled, { css } from 'styled-components';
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
import { device } from '@/styles/break-points';
import { Constant, Resources } from '@/resources';
import { getClassifiedServiceIds } from '@/utils/common';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';

export const ManageListingListPCContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px;
  border-radius: 0 0 4px 4px;
  background-color: #fff;
`;

const ManageListingListPCItemWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: 1px solid var(--cement-light);
  border-radius: 4px;
  padding: 16px;
`;

const InfoClassifiedWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const InfoClassifiedDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 578px;

  ${device.down.lg`
    min-width: calc(50% - 16px);
  `}
`;

const InfoClassifiedButtonsWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  justify-content: space-between;
  z-index: 1;
  ${props =>
    props?.flexEnd &&
    css`
      align-items: flex-end;
    `}
  .button-wrapper {
    display: flex;
    gap: 8px;
  }
`;

const ClassifiedFromMBNWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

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
  }
  .link {
    text-decoration: underline;
    text-underline-offset: 3px;
    color: var(--default);
    cursor: pointer;
  }
`;

const LineVertical = styled.div`
  width: 1px;
  background: #d9d9d9;
  border-radius: 1px;
`;

export const ManageListingListPCItem = ({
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
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({});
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

  const onRedirectMBN = (url, e) => {
    e.preventDefault();
    e.stopPropagation();

    redirectToMBN(url, true, true);
  };

  const serviceIds = getClassifiedServiceIds(item);

  const isCateDelete = item?.is_cate_delete || false;

  return (
    <ManageListingListPCItemWrapper key={item.id}>
      <ClassifiedBadges serviceIds={serviceIds} />
      <ClassifiedStatus item={item} />
      <InfoClassifiedWrapper>
        <InfoClassifiedDetailWrapper>
          <InfoClassified item={item} />

          {!item.has_benefits && showBenefit && (
            <div className="flex gap-1 items-center rounded-lg border border-solid border-[#FFDD6A] bg-[#FFF7E2] p-2 relative">
              <img src={'/icons/24/loa.svg'} alt="" width={24} height={24} />
              <p className="text-[13px] text-[#222]">
                Tin đăng của bạn được hiển thị thêm 3 lý do nên ứng tuyển. Bổ
                sung nội dung{' '}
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

          <InfoClassifiedButtonsWrapper
            flexEnd={item.source_id === Constant.sourceId.mbn}
          >
            {item.source_id === Constant.sourceId.mbn ? (
              <ClassifiedFromMBNWrapper>
                <span>
                  Tin từ{' '}
                  <div className="inline-block">
                    <img
                      src="/images/logo-mbn.png"
                      width={80}
                      height={12}
                      alt="logo MBN"
                    />
                  </div>
                </span>

                {isCateDelete ? (
                  <span
                    className="link"
                    onClick={() => setWarningJobType(true)}
                  >
                    Gia hạn tin
                  </span>
                ) : (
                  <a
                    href={`${Resources.mbnPages.buyServiceJob(item.id)}`}
                    onClick={e =>
                      onRedirectMBN(
                        Resources.mbnPages.buyServiceJob(item.id),
                        e
                      )
                    }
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
          </InfoClassifiedButtonsWrapper>
        </InfoClassifiedDetailWrapper>

        <LineVertical />

        {item.error_message && item.error_message?.includes('<li>') ? (
          <BoxError message={item.error_message} item={item} />
        ) : (
          <ClassifiedPerformance
            data={data}
            item={item}
            totalApplied={item.total_applies}
          />
        )}
      </InfoClassifiedWrapper>
    </ManageListingListPCItemWrapper>
  );
};

export const PaginationWrapper = styled.div`
  display: flex;
  flex-grow: 1;
  align-items: end;
  justify-content: flex-end;
  margin-top: 32px;
  padding-right: 16px;
  ${device.down.md`
    justify-content: center;
    margin: 20px auto;
    padding-right: 0;
  `}
`;
