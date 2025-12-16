import { Resources } from '@/resources';
import {
  RankInfo,
  bodyOverflow,
  formatDate,
  toastUnimplementFeature
} from '@/utils/common';
import { useRouter } from 'next/router';
import { Fragment, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Constant } from '@/resources';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import { manageServices } from '@/services/manage-services';
import { toast } from 'react-toastify';
import { device } from '@/styles/break-points';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { Button, ButtonVariant } from '../../form';
import Table from '../../table';
import queryString from 'query-string';
import Image from 'next/image';
import { LineHR } from '@/components/layout/type/common/header/header-top/header-search/search-detail/style';
import { classifiedServices } from '@/services';

const keyCode = {
  upFree: 'up_free_now',
  upBuy: 'up_buy',
  upHistory: 'up_history',
  upNow: 'up_now',
  hide: 'hide',
  show: 'show',
  edit: 'edit',
  service: 'service'
};

const StatusWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: ${props => props.color};
  }
`;

const Circle = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${props => props.color};
`;

export const ClassifiedStatus = ({ item }) => {
  return (
    <StatusWrapper color={item.status_color}>
      <Circle color={item.status_color} />
      <span>{item.status_name}</span>
    </StatusWrapper>
  );
};

const InfoClassifiedDetail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const ClassifiedTitle = styled.a`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;

  ${device.up.lg`
    &:hover {
      color: var(--default);
    }
  `}
`;

const ClassifiedContent = styled.div`
  display: flex;
  gap: 16px;
`;

const ClassifiedSalaryAndLocation = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
  }
`;

const ClassifiedId = styled.div`
  font-size: 12px;
  line-height: 18px;
  color: #64646d;
`;

export const InfoClassified = ({ item, isShowExpired = false }) => {
  return (
    <InfoClassifiedDetail>
      <ClassifiedTitle href={item.url} target="_blank">
        {item.title}
      </ClassifiedTitle>
      <ClassifiedContent>
        <ClassifiedSalaryAndLocation>
          <img src="/icons/salary-icon.svg" alt="salary" />
          <span>{item.price_display ? item.price_display : 'Thỏa thuận'}</span>
        </ClassifiedSalaryAndLocation>
        <ClassifiedSalaryAndLocation>
          <img src="/icons/location-icon-fill.svg" alt="location" />
          <span>{item.location}</span>
        </ClassifiedSalaryAndLocation>
      </ClassifiedContent>
      <ClassifiedId>Mã tin: {item.id}</ClassifiedId>
      {isShowExpired && item.service_end && (
        <ClassifiedId>
          Ngày hết hạn: {formatDate(item.service_end, 'dd/MM/yyyy')}
        </ClassifiedId>
      )}
    </InfoClassifiedDetail>
  );
};

export const InfoClassifiedDetailListing = ({
  item,
  isShowExpired = false
}) => {
  return (
    <InfoClassifiedDetail>
      <ClassifiedContent>
        <ClassifiedSalaryAndLocation>
          <img src="/icons/salary-icon.svg" alt="salary" />
          <span>{item.price_display ? item.price_display : 'Thỏa thuận'}</span>
        </ClassifiedSalaryAndLocation>
        <ClassifiedSalaryAndLocation>
          <img src="/icons/location-icon-fill.svg" alt="location" />
          <span>{item.location}</span>
        </ClassifiedSalaryAndLocation>
      </ClassifiedContent>
      <ClassifiedId>Mã tin: {item.id}</ClassifiedId>
      {isShowExpired && item.service_end && (
        <ClassifiedId>
          Ngày hết hạn: {formatDate(item.service_end, 'dd/MM/yyyy')}
        </ClassifiedId>
      )}
    </InfoClassifiedDetail>
  );
};

const ButtonWrapper = styled.div`
  position: relative;
  width: ${props =>
    props.code === 'buy' || props.code === 'show' ? '140' : '108'}px;
  height: 40px;
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  background: ${props =>
    props.code === 'buy'
      ? '#02296a'
      : props.code === 'refresh'
      ? '#DCF4FD'
      : '#ECEDEF'};
  border-radius: 8px;
  cursor: pointer;

  .content {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: ${props =>
      props.code === 'buy'
        ? '#ffffff'
        : props.code === 'refresh'
        ? '#02296A'
        : '#000000'};
  }
`;

const ButtonsClassified = ({
  item,
  fetchAfterAction,
  classified,
  updateDataTracking,
  setSelectedClassified,
  setActiveHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  categoryConfig,
  setWarningJobType,
  setLoading,
  setOpenPushService
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    }
  } = useAppContext();

  const router = useRouter();

  const [showPushClassified, setShowPushClassified] = useState(false);
  const [commands, setCommands] = useState(item.childs);

  const handleClickButton = item => {
    if (item.code === 'hide') {
      // do action
      setIsOpenConfirmBox(true);
      setInfoConfirmBox({
        image: '/images/alert.png',
        title: `Bạn chắc chắn muốn ${item.label}?`,
        onConfirm: async () => {
          setInfoConfirmBox(defaultConfirmBox);
          const resp = await manageServices.hideClassified(classified.id);

          if (resp.success) {
            toast.success(`${item.label} thành công`);
            fetchAfterAction();
          } else {
            toast.error(resp.error.message);
          }

          setIsOpenConfirmBox(false);
        }
      });
    } else if (item.code === 'show') {
      showClassified(item, classified, fetchAfterAction, updateDataTracking);
    } else if (item.code === 'refresh') {
      setOpenPushService(true);
      if (setSelectedClassified) {
        setSelectedClassified(classified);
      }
    } else if (item.code === 'buy') {
      const isDelete = isDeleteCateManage();
      if (isDelete) {
        setShowPushClassified(false);
        return;
      }
      router.push({
        pathname: Resources.pages.buyService,
        hash: queryString.stringify({
          id: classified.id
        })
      });
    } else if (item.code === Constant.manage_listing.keyCode.edit) {
      const isDelete = isDeleteCateManage();
      if (isDelete) {
        setShowPushClassified(false);
        return;
      }
      if (classified?.source_id === Constant.sourceId.mbn) {
        window.open(`${Resources.mbnPages.addPost}#id=${classified.id}`);
      } else {
        router.push(`${Resources.pages.postingFlow}#id=${classified.id}`);
      }
    } else {
      toastUnimplementFeature();
    }
  };

  const showClassified = async (
    item,
    classified,
    fetchAfterAction,
    updateDataTracking
  ) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 10000);

    const resp = await manageServices.showClassified(classified.id);

    if (resp.success) {
      await fetchAfterAction(true);
      await updateDataTracking(classified.id);
      toast.success(`${item.label} thành công`);
    } else {
      toast.error(resp.error.message);
    }
  };

  const trackingUpJob = item => {
    const catConfig = categoryConfig || {};

    dataLayer.push(
      dataLayer.push({
        event: 'push_posting',
        button_name: item.label,
        post_id: classified.id,
        post_category: catConfig[classified.category_id]?.name || '',
        post_category2: catConfig[classified.subcategory_id]?.name || '',
        post_category3: classified.job_types
          ? catConfig[classified.job_types[0]]?.name || ''
          : '',
        user_id: self?.id ?? null,
        user_type: RankInfo[loyalty?.loyalty_id]?.title || ''
      })
    );
  };

  const isDeleteCateManage = () => {
    const isRemove = classified?.is_cate_delete || false;
    if (isRemove) {
      setWarningJobType(true);
    }
    return isRemove;
  };

  return (
    <>
      <ButtonWrapper code={item.code} onClick={() => handleClickButton(item)}>
        <img
          src={`/icons/icon-${item.code}.svg`}
          alt={item.code}
          width={20}
          height={20}
        />
        <span className="content">{item.label}</span>

        {!isMobile && (
          <RenderExpand
            commands={commands}
            classified={classified}
            expand={showPushClassified}
            setExpand={setShowPushClassified}
            setActiveHistory={setActiveHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
          />
        )}
      </ButtonWrapper>

      {showPushClassified && isMobile && (
        <RenderExpandMobile
          commands={commands}
          classified={classified}
          expand={showPushClassified}
          setExpand={setShowPushClassified}
          setActiveHistory={setActiveHistory}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
        />
      )}
    </>
  );
};

export const RenderButtonsClassified = ({
  item,
  fetchAfterAction,
  updateDataTracking,
  setSelectedClassified,
  setActiveHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  categoryConfig,
  setWarningJobType,
  setLoading,
  setOpenPushService
}) => {
  if (item.commands) {
    const commands = item.commands.filter(i => i.inline);
    if (commands.length > 0) {
      return (
        <>
          {commands.map(b => (
            <ButtonsClassified
              key={b.code}
              item={b}
              classified={item}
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
          ))}
        </>
      );
    }
  }
};

const MenuItemWrapper = styled.div`
  position: absolute;
  right: 0;
  bottom: 48px;
  display: ${props => (props.expand ? 'flex' : 'none')};
  flex-direction: column;
  border-radius: 8px;
  box-shadow: 0px 1px 8px 0px #00000014;
  background: #ffffff;
  width: ${props => props.width};
  z-index: 2;
`;

const MenuItemManageButton = styled.div`
  display: flex;
  gap: 8px;
  border-bottom: 1px solid #ecedef;
  padding: 10px 16px;
  transition: all 0.25s ease-in;
  white-space: nowrap;
  align-items: center;

  .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000000;
  }

  ${device.up.lg`
    &:hover {
      background-color: #dcf4fd;

      &:first-child {
        border-top-right-radius: 8px;
        border-top-left-radius: 8px;
      }

      &:last-child {
        border-bottom-left-radius: 8px;
        border-bottom-right-radius: 8px;
      }
    }
  `}
`;

const BadgeCount = styled.div`
  height: 16px;
  padding: 0 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  line-height: 15px;
  text-transform: capitalize;
`;

const defaultConfirmBox = {
  image: '',
  title: '',
  onConfirm: () => {}
};

const RenderExpand = ({
  commands,
  setExpand,
  expand,
  classified,
  fetchAfterAction,
  width,
  setActiveHistory,
  setActiveServiceHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  setWarningJobType,
  dataHistoryPush
}) => {
  const ref = useRef();
  const router = useRouter();

  const [showBadge, setShowBadge] = useState(true);

  useOnClickOutside(ref, () => {
    if (expand) {
      setExpand(false);
    }
  });

  const handleClickButton = async item => {
    switch (item.code) {
      case Constant.manage_listing.keyCode.edit: {
        const isDelete = isDeleteCateManage();
        if (isDelete) {
          return;
        }
        const checkBlockResp = await classifiedServices.editCheckBlock({
          classified_id: classified.id
        });

        if (checkBlockResp.success) {
          if (classified?.source_id === Constant.sourceId.mbn) {
            window.open(`${Resources.mbnPages.addPost}#id=${classified.id}`);
          } else {
            router.push(`${Resources.pages.postingFlow}#id=${classified.id}`);
          }
        } else {
          toast.error(checkBlockResp.error?.message || Resources.generalError);
        }

        break;
      }
      case Constant.manage_listing.keyCode.hide:
        setIsOpenConfirmBox(true);
        setInfoConfirmBox({
          image: '/images/alert.png',
          title: `Bạn chắc chắn muốn ${item.label}?`,
          onConfirm: async () => {
            setInfoConfirmBox(defaultConfirmBox);
            const resp = await manageServices.hideClassified(classified.id);

            if (resp.success) {
              toast.success(`${item.label} thành công`);
              fetchAfterAction();
            } else {
              toast.error(resp.error.message);
            }

            setIsOpenConfirmBox(false);
          }
        });
        break;

      case Constant.manage_listing.keyCode.upHistory:
        setActiveHistory(true);
        setShowBadge(false);
        break;

      case Constant.manage_listing.keyCode.service:
        setActiveServiceHistory(true);
        break;

      case Constant.manage_listing.keyCode.extend:
        const isDelete = isDeleteCateManage();
        if (isDelete) {
          return;
        }
        window.open(`${Resources.mbnPages.buyServiceJob(classified.id)}`);
        break;

      case Constant.manage_listing.keyCode.manage:
        window.open(`${Resources.mbnPages.manageListing}`);
        break;

      default:
        toastUnimplementFeature();
        break;
    }
  };

  const isDeleteCateManage = () => {
    const isRemove = classified?.is_cate_delete || false;
    if (isRemove) {
      setWarningJobType(true);
    }
    return isRemove;
  };

  return (
    <MenuItemWrapper width={width} ref={ref} expand={expand}>
      {commands &&
        commands.map(b => (
          <Fragment key={b.code}>
            <MenuItemManageButton
              onClick={() => handleClickButton(b)}
              key={b.code}
            >
              <img src={`/icons/icon-${b.code}.svg`} alt={b.code} />
              <span className="title">{b.label}</span>
              {b.code === Constant.manage_listing.keyCode.manage &&
                classified.source_id === Constant.sourceId.mbn && (
                  <Image
                    src="/images/logo-mbn.png"
                    width={80}
                    height={11}
                    alt={b.code}
                  />
                )}
              {b.code == Constant.manage_listing.keyCode.upHistory &&
                dataHistoryPush?.waiting?.length > 0 &&
                showBadge && (
                  <BadgeCount>{dataHistoryPush?.waiting?.length}</BadgeCount>
                )}
            </MenuItemManageButton>
          </Fragment>
        ))}
    </MenuItemWrapper>
  );
};

const ButtonExpand = styled.div`
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: #ecedef;
  border-radius: 8px;
`;

const RenderExpandMobileBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 8000;
  width: 100vw;
  height: 100vh;
  background: #71737566;
`;

const RenderExpandMobileWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 8001;
  width: calc(100vw - 16px);
  position: fixed;
  bottom: 28px;
  right: 8px;
`;

const MenuItemMobile = styled.div`
  display: flex;
  gap: 8px;
  border-bottom: 1px solid #ecedef;
  padding: 16px;
  transition: all 0.25s ease-in;

  &:last-child {
    border-bottom: none;
  }

  span {
    font-size: 14px;
    line-height: 21px;
  }
`;

const ButtonsAction = styled.div`
  background-color: #fff;
  border-radius: 8px;
`;

const ButtonClose = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background-color: #fff;
  border-radius: 8px;
  transition: all 0.25s ease-in;

  span {
    font-size: 14px;
    line-height: 21px;
  }
`;

const RenderExpandMobile = ({
  commands,
  expand,
  setExpand,
  classified,
  fetchAfterAction,
  setActiveHistory,
  setActiveServiceHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  setWarningJobType,
  dataHistoryPush
}) => {
  const ref = useRef();
  const router = useRouter();

  const [showBadge, setShowBadge] = useState(true);

  useEffect(() => {
    bodyOverflow(expand);
    return () => bodyOverflow(false);
  }, [expand]);

  const handleClickButton = async item => {
    switch (item.code) {
      case Constant.manage_listing.keyCode.edit: {
        const isDelete = isDeleteCateManage();
        if (isDelete) {
          setExpand(false);
          return;
        }
        const checkBlockResp = await classifiedServices.editCheckBlock({
          classified_id: classified.id
        });

        if (checkBlockResp.success) {
          if (classified?.source_id === Constant.sourceId.mbn) {
            window.open(`${Resources.mbnPages.addPost}#id=${classified.id}`);
          } else {
            router.push(`${Resources.pages.postingFlow}#id=${classified.id}`);
          }
        } else {
          toast.error(checkBlockResp.error?.message || Resources.generalError);
        }
        break;
      }
      case Constant.manage_listing.keyCode.hide:
        setIsOpenConfirmBox(true);
        setInfoConfirmBox({
          image: '/images/alert.png',
          title: `Bạn chắc chắn muốn ${item.label}?`,
          onConfirm: async () => {
            setInfoConfirmBox(defaultConfirmBox);
            const resp = await manageServices.hideClassified(classified.id);

            if (resp.success) {
              toast.success(`${item.label} thành công`);
              fetchAfterAction();
            } else {
              toast.error(resp.error.message);
            }

            setIsOpenConfirmBox(false);
          }
        });
        break;

      case Constant.manage_listing.keyCode.upHistory:
        setActiveHistory(true);
        setShowBadge(false);
        break;

      case Constant.manage_listing.keyCode.service:
        setActiveServiceHistory(true);
        break;

      case Constant.manage_listing.keyCode.extend:
        const isDelete = isDeleteCateManage();
        if (isDelete) {
          setExpand(false);
          return;
        }
        window.open(`${Resources.mbnPages.buyServiceJob(classified.id)}`);
        break;

      case Constant.manage_listing.keyCode.manage:
        window.open(`${Resources.mbnPages.manageListing}`);
        break;

      default:
        toastUnimplementFeature();
        break;
    }
  };

  const onCloseExpand = () => {
    setExpand(false);
  };

  const isDeleteCateManage = () => {
    const isRemove = classified?.is_cate_delete || false;
    if (isRemove) {
      setWarningJobType(true);
    }
    return isRemove;
  };

  return (
    <>
      <RenderExpandMobileBackDrop />

      <RenderExpandMobileWrapper ref={ref}>
        <ButtonsAction>
          {commands.map(item => (
            <MenuItemMobile
              onClick={() => handleClickButton(item)}
              key={item.code}
            >
              <img src={`/icons/icon-${item.code}.svg`} alt={item.code} />
              <span>{item.label}</span>
              {item.code === Constant.manage_listing.keyCode.manage &&
                classified.source_id === Constant.sourceId.mbn && (
                  <Image
                    src="/images/logo-mbn.png"
                    width={80}
                    height={11}
                    alt={item.code}
                  />
                )}

              {item.code == Constant.manage_listing.keyCode.upHistory &&
                dataHistoryPush?.waiting?.length > 0 &&
                showBadge && (
                  <BadgeCount>{dataHistoryPush?.waiting?.length}</BadgeCount>
                )}
            </MenuItemMobile>
          ))}
        </ButtonsAction>

        <ButtonClose onClick={onCloseExpand}>
          <img src={`/icons/x-button.svg`} alt="close" width={16} height={16} />
          <span>Hủy</span>
        </ButtonClose>
      </RenderExpandMobileWrapper>
    </>
  );
};

const ButtonClassifiedExpand = ({
  item,
  classified,
  fetchAfterAction,
  setActiveServiceHistory,
  setSelectedClassified,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  setWarningJobType,
  dataHistoryPush,
  setDataHistoryPush,
  setActiveHistory
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [expand, setExpand] = useState(false);

  useEffect(() => {
    if (expand) {
      getHistoryData();
    }
  }, [expand]);

  const handleExpand = () => {
    setExpand(!expand);
    if (setSelectedClassified) {
      setSelectedClassified(classified);
    }
  };

  const getHistoryData = async () => {
    const resp = await manageServices.getHistoryPush({ id: classified.id });

    if (resp.success) {
      setDataHistoryPush(resp.data);
    }
  };

  return (
    <>
      <ButtonExpand onClick={handleExpand}>
        <img src="/icons/3-dot.svg" alt="" />

        {!isMobile && (
          <RenderExpand
            commands={item}
            setExpand={setExpand}
            expand={expand}
            classified={classified}
            fetchAfterAction={fetchAfterAction}
            setActiveServiceHistory={setActiveServiceHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
            setWarningJobType={setWarningJobType}
            dataHistoryPush={dataHistoryPush}
            setActiveHistory={setActiveHistory}
          />
        )}
      </ButtonExpand>

      {expand && isMobile && (
        <RenderExpandMobile
          commands={item}
          setExpand={setExpand}
          expand={expand}
          classified={classified}
          fetchAfterAction={fetchAfterAction}
          setActiveServiceHistory={setActiveServiceHistory}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
          setWarningJobType={setWarningJobType}
          dataHistoryPush={dataHistoryPush}
          setActiveHistory={setActiveHistory}
        />
      )}
    </>
  );
};

export const RenderButtonsPopupClassified = ({
  item,
  fetchAfterAction,
  setActiveServiceHistory,
  setSelectedClassified,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  setWarningJobType,
  dataHistoryPush,
  setDataHistoryPush,
  setActiveHistory
}) => {
  if (item.commands) {
    const commands = item.commands.filter(i => i.popup);

    if (commands.length > 0) {
      return (
        <ButtonClassifiedExpand
          item={commands}
          classified={item}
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
      );
    }
  }
};

const ClassifiedBadgeWrapper = styled.div`
  padding: 4px 16px;
  border-radius: 0px 0px 4px 4px;

  background: ${props =>
    props.serviceId &&
    Constant.badgeServicesManager[props.serviceId]?.background};

  span {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #ffffff;
  }
`;

const BadgeListWrapper = styled.div`
  position: absolute;
  right: 0;
  top: 0;

  display: flex;
  gap: 8px;

  .badge:last-child {
    border-radius: 0 4px 0 4px !important;
  }
`;

export const ClassifiedBadges = ({ serviceIds }) => {
  // Bỏ nhãn dịch vụ topads + tuyển gấp khi mua tin từ MBN
  const excludedIds = [8, 16];
  return (
    <BadgeListWrapper>
      {serviceIds
        ?.filter(serviceId => !excludedIds.includes(serviceId))
        .map(serviceId => (
          <ClassifiedBadge key={serviceId} serviceId={serviceId} />
        ))}
    </BadgeListWrapper>
  );
};

const ClassifiedBadge = ({ serviceId }) => {
  if (serviceId > 0)
    return (
      <ClassifiedBadgeWrapper className="badge" serviceId={serviceId}>
        <span>{Constant.badgeServicesManager[serviceId]?.label}</span>
      </ClassifiedBadgeWrapper>
    );

  return null;
};

const BtnClose = styled.div`
  border: 1px solid #02296a;
  color: #212325cc;
  background: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px;
  width: 50%;
  height: 39px;
  margin-right: 8px;
  cursor: pointer;

  font-family: Arial;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

const BtnSubmit = styled(BtnClose)`
  border: 1px solid #ffffff;
  color: white;
  background: #02296a;
`;

const BodyConfirmBoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;

  span {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

export const ConfirmBox = ({
  setIsOpenConfirmBox,
  isOpenConfirmBox,
  image,
  title,
  onConfirm
}) => {
  const renderFooter = () => (
    <>
      <BtnClose onClick={() => setIsOpenConfirmBox(false)}>Đóng</BtnClose>
      <BtnSubmit onClick={onConfirm}>Đồng ý</BtnSubmit>
    </>
  );

  return (
    <PopupWrapper>
      <Popup
        open={isOpenConfirmBox}
        onClose={() => setIsOpenConfirmBox(false)}
        closeWhenClickOutside={false}
        type={PopupType.center}
        height="243px"
        width="400px"
        zIndex={8001}
        headerConfig={{ title: 'Xác nhận' }}
        footer={renderFooter()}
        body={
          <BodyConfirmBoxWrapper>
            <img src={image} alt="" />
            <span>{title}</span>
          </BodyConfirmBoxWrapper>
        }
      />
    </PopupWrapper>
  );
};

const BodySucceedWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const BodySucceedHeaderWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 12px 12px 0 0;
`;

const BodySucceedContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  justify-content: center;
  padding: 0 32px;
`;

const BodySucceedContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .title {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

const PopupWrapper = styled.div`
  .modal-content {
    margin: 0 8px;
  }
`;

export const PopupSucceed = ({ open, setOpen, setActiveHistory }) => {
  const handleClick = () => {
    setOpen(false);
    setActiveHistory(true);
  };

  return (
    <PopupWrapper>
      <Popup
        open={open}
        closeWhenClickOutside={false}
        onClose={() => setOpen(false)}
        type={PopupType.center}
        width="360px"
        height="309px"
        body={
          <BodySucceedWrapper>
            <BodySucceedHeaderWrapper>
              <img
                src="/icons/x-button.svg"
                alt=""
                onClick={() => setOpen(false)}
                width={24}
                height={24}
              />
            </BodySucceedHeaderWrapper>

            <BodySucceedContentWrapper>
              <BodySucceedContent>
                <img src="/images/payment-success.png" alt="" />
                <span className="title">Mua đẩy tin thành công</span>
              </BodySucceedContent>

              <Button variant={ButtonVariant.solidBlue} onClick={handleClick}>
                <span>Xem lịch đẩy tin</span>
              </Button>
            </BodySucceedContentWrapper>
          </BodySucceedWrapper>
        }
      />
    </PopupWrapper>
  );
};

const BodyHistoryWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px 32px;
  gap: 16px;

  ${device.down.md`
    padding: 16px;
  `}
`;

const BodyHistoryTabs = styled.div`
  display: flex;
  gap: 16px;

  .header {
    height: 32px;
    padding: 6px 0 6px 0;
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    cursor: pointer;
    display: flex;
    gap: 8px;
    align-items: center;
    user-select: none;

    .badge {
      border-radius: 8px;
      background: #dbeeff;
      color: #084ab9;
      font-size: 12px;
      line-height: 18px;
      padding: 2px 8px;
    }
  }

  .active {
    border-bottom: 1px solid #084ab9;
    color: #084ab9;
    font-weight: 600;

    .badge {
      background: #084ab9;
      color: #dbeeff;
    }
  }

  ${device.down.md`
    height: 41px;
    padding: 6px;

    .header {
      height: 29px;
      padding-top: 4px;
      font-weight: 700;
    }
  `}
`;

const BodyHistoryContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const columnsWaitingPush = [
  { id: 'up_time', label: 'Thời gian', align: 'left' },
  { id: 'up_date', label: 'Ngày', align: 'left' },
  { id: 'service_name', label: 'Loại dịch vụ', align: 'left' }
];

const columnsCompletedPush = [
  { id: 'up_time', label: 'Thời gian', align: 'left' },
  { id: 'up_date', label: 'Ngày', align: 'left' },
  { id: 'service_name', label: 'Loại dịch vụ', align: 'left' }
];

export const PopupHistory = ({
  open,
  setOpen,
  classified,
  activeTab,
  setActiveTab,
  setOpenPushService,
  dataHistoryPush = {}
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [data, setData] = useState(dataHistoryPush);

  //--------------------Effects---------------------
  useEffect(() => {
    if (Object.keys(dataHistoryPush).length > 0) {
      setData(dataHistoryPush);
    } else {
      getHistoryData();
    }
  }, [dataHistoryPush]);

  //--------------------Functions---------------------
  const handleTabs = tab => {
    if (tab === 'waiting_push') {
      setActiveTab('waiting_push');
    } else if (tab === 'pushed') {
      setActiveTab('pushed');
    }
  };

  const getHistoryData = async () => {
    const resp = await manageServices.getHistoryPush({ id: classified.id });

    if (resp.success) {
      setData(resp.data);
    }
  };

  const onClosePopup = () => {
    setActiveTab('waiting_push');
    setOpen(false);
  };

  return (
    <Popup
      open={open}
      onClose={onClosePopup}
      closeWhenClickOutside={false}
      scrollBody={true}
      type={isMobile ? PopupType.pinBottom70Percent : PopupType.center}
      height={!isMobile ? '540px' : '100%'}
      width="560px"
      headerConfig={{
        title: 'Lịch đẩy tin',
        hasClose: true
      }}
      zIndex={8001}
      body={
        <BodyHistoryWrapper>
          <BodyHistoryTabs>
            <div
              className={`header ${activeTab === 'waiting_push' && 'active'}`}
              onClick={() => handleTabs('waiting_push')}
            >
              <span>Lịch chờ đẩy</span>
              {data?.waiting?.length > 0 && (
                <div className="badge">{data.waiting.length}</div>
              )}
            </div>
            <div
              className={`header ${activeTab === 'pushed' && 'active'}`}
              onClick={() => handleTabs('pushed')}
            >
              <span>Lịch đã đẩy</span>
              {data?.completed?.length > 0 && (
                <div className="badge">{data.completed.length}</div>
              )}
            </div>
          </BodyHistoryTabs>

          <BodyHistoryContentWrapper>
            {activeTab === 'waiting_push' ? (
              <>
                {data?.waiting?.length > 0 ? (
                  <Table rows={data.waiting} columns={columnsWaitingPush} />
                ) : (
                  <NotfoundWrapper>
                    <img
                      src="/images/buy-service/empty-cart.png"
                      alt=""
                      width={240}
                      height={240}
                    />
                    <span className="content_error">
                      Tin chưa có lịch đẩy nào. <br />
                      Đẩy tin để tin của bạn được tiếp cận nhiều người xem hơn
                    </span>

                    <div
                      className="btn"
                      onClick={() => {
                        setOpen(false);
                        setOpenPushService(true);
                      }}
                    >
                      <img
                        src="/icons/icon-refresh.svg"
                        alt=""
                        width={20}
                        height={20}
                      />
                      <span>Mua đẩy tin</span>
                    </div>
                  </NotfoundWrapper>
                )}
              </>
            ) : (
              <>
                {data?.completed?.length > 0 ? (
                  <Table rows={data.completed} columns={columnsCompletedPush} />
                ) : (
                  <NotfoundWrapper>
                    <img
                      src="/images/buy-service/empty-cart.png"
                      alt=""
                      width={240}
                      height={240}
                    />
                    <span className="content_error">
                      Tin chưa có lịch đẩy nào. <br />
                      Đẩy tin để tin của bạn được tiếp cận nhiều người xem hơn
                    </span>

                    <div
                      className="btn"
                      onClick={() => {
                        setOpen(false);
                        setOpenPushService(true);
                      }}
                    >
                      <img
                        src="/icons/icon-refresh.svg"
                        alt=""
                        width={20}
                        height={20}
                      />
                      <span>Mua đẩy tin</span>
                    </div>
                  </NotfoundWrapper>
                )}
              </>
            )}
          </BodyHistoryContentWrapper>
        </BodyHistoryWrapper>
      }
    />
  );
};

const NotfoundWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;

  .content_error,
  .notify {
    color: #000;
    font-size: 15px;
    line-height: 23px;
    text-align: center;
  }

  .notify {
    color: #64646d;
  }

  .btn {
    cursor: pointer;
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: #dcf4fd;
    width: 240px;
    height: 40px;

    > span {
      color: #02296a;
      font-size: 14px;
      font-weight: 600;
      line-height: 21px;
    }
  }
`;

const LineGrey = styled.div`
  width: ${props => (props.width ? props.width : '100%')};
  height: ${props => props.height};
  background-color: #ecedef;
  margin: 0 auto;

  ${device.down.md`
    width: 100%;
  `}
`;

const ClassifiedPerformanceWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: ${props => props.width};
`;

const ClassifiedPerformanceTitle = styled.span`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000000;
`;

const ClassifiedPerformanceBoxWrapper = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.md`
    gap: 4px;
    justify-content: space-between;
  `}
`;

const ClassifiedPerformanceBox = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid #084ab9;
  padding: 4px 12px;
  min-width: 115px;
  width: 100%;

  .title {
    font-family: Arial;
    font-size: 12px;
    line-height: 18px;
    white-space: nowrap;
  }

  .content {
    font-family: Arial;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #084ab9;
  }

  ${device.down.md`
    min-width: 100px;
    padding: 4px 4px;
  `}
`;

const ClassifiedPerformanceDetail = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: flex-end;

  > div {
    width: fit-content;
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    span {
      font-family: Arial;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      display: flex;
      gap: 4px;
      align-items: center;
    }

    .img {
      background: url('/icons/quick-view-black.svg') center center no-repeat;
      width: 16px;
      height: 16px;
    }

    ${device.up.lg`
    &:hover {
    span {
      color: #084ab9;
    }

    .img {
      background: url('/icons/quick-view-blue.svg')center center no-repeat;
      width: 16px;
      height: 16px;
    }
  }
  `}
  }
`;

const DropClassified = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  .title-drop {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #f23838;
  }

  .drop-wrapper {
    display: flex;
    align-items: center;
  }
`;

export const ClassifiedPerformance = ({ data, item, width, totalApplied }) => {
  const router = useRouter();
  const handleClick = () => {
    router.push(`/dashboard/manage-listing/detail#id=${item.id}`);
  };

  return (
    <ClassifiedPerformanceWrapper width={width}>
      <ClassifiedPerformanceTitle>Hiệu quả đăng tin</ClassifiedPerformanceTitle>

      <ClassifiedPerformanceBoxWrapper>
        <ClassifiedPerformanceBox>
          <span className="title">Vị trí</span>
          <span className="content">
            {data?.is_updating ? (
              <img src="/icons/spinner.svg" alt="" />
            ) : item.is_hidden || data?.page === 0 ? (
              '-'
            ) : data?.page ? (
              <DropClassified>
                <span>Trang {data?.page}</span>
                <div>
                  {!item.has_schedule && (
                    <>
                      {data.page - 1 > 0 && (
                        <div className="drop-wrapper">
                          <span className="title-drop">-{data.page - 1}</span>
                          <img
                            src="/icons/drop-classified.svg"
                            alt=""
                            width={12}
                            height={12}
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </DropClassified>
            ) : (
              ''
            )}
          </span>
        </ClassifiedPerformanceBox>
        <ClassifiedPerformanceBox>
          <span className="title">Lượt xem tin</span>
          <span className="content">{item.total_views}</span>
        </ClassifiedPerformanceBox>
        <ClassifiedPerformanceBox>
          <span className="title">Lượt ứng tuyển</span>
          <span className="content">{totalApplied || 0}</span>
        </ClassifiedPerformanceBox>
      </ClassifiedPerformanceBoxWrapper>

      <ClassifiedPerformanceDetail>
        <div onClick={handleClick}>
          <span>Xem thống kê chi tiết</span>
          <span className="img"></span>
        </div>
      </ClassifiedPerformanceDetail>
    </ClassifiedPerformanceWrapper>
  );
};

const ManageListingNotFoundWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #fff;
  min-height: ${props => props.minHeight};

  img {
    ${device.down.md`
      width: 164px;
      height: 164px;
      margin-top: 64px;
    `}
  }

  span {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  ${device.up.lg`
    justify-content: center;
  `}
`;

export const ManageListingNotFound = ({ minHeight }) => {
  return (
    <ManageListingNotFoundWrapper minHeight={minHeight}>
      <img src="/images/manage-listing-not-found.png" alt="" />
      <span>Không tìm thấy kết quả phù hợp</span>
    </ManageListingNotFoundWrapper>
  );
};

const ServiceHistoryWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  ${device.down.md`
    padding: 16px 12px;
    .invoice-group-header {
      font-size: 15px !important;
      line-height: 22.5px !important;
    }
  `}

  .wrapper {
    border: 1px solid var(--Bolder-Bolder-default, #dadcdf);
    border-radius: 8px;
  }

  .invoice-group-header {
    background: #f1f3f4;
    padding: 12px 16px;
    font-weight: 400;
    font-size: 14px;
    line-height: 21px;
    color: #202124;
    border-radius: 8px 8px 0px 0px;
  }
`;

const ServiceHistoryHeader = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 16px 4px;
  border-radius: 8px;
  justify-content: space-between;

  .title_header {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    color: #64646d;
    width: 90px;
  }

  .custom_width {
    width: 110px;
  }
`;

const ServiceHistoryContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ServiceNameContent = styled.div`
  display: flex;
  justify-content: space-between;
  color: #000;
  padding: 16px;

  font-family: Arial;
  font-size: 12px;
  line-height: 18px;
`;

const ServiceHistoryContent = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-top: 8px;

  font-family: Arial;
  font-size: 14px;
  line-height: 21px;

  .content {
    width: 90px;
  }

  .custom_width {
    width: 110px;
  }
`;

const ServiceHistoryMobileWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ErrorWrapper = styled.div`
  margin: 50px auto;
  max-width: 600px;
  text-align: center;
  padding: 16px;

  p {
    margin-top: 4px;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }

  ${device.down.md`
    padding: 8px;
  `}
`;

const ServiceHistoryContentMobileWrapper = styled(ServiceHistoryMobileWrapper)`
  gap: 8px;
  margin: 0 auto;
`;

const ServiceHistoryMobileHeader = styled.div`
  display: flex;
  gap: 16px;
  padding: 0px 16px;
  border-radius: 8px;
  justify-content: space-between;

  .title_header {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    color: #64646d;
    width: 90px;
  }

  .custom_width {
    width: 110px;
  }
`;

const ServiceHistoryContentMobile = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 16px 16px 16px;

  font-family: Arial;
  font-size: 14px;
  line-height: 21px;

  .title_content_mobile {
    min-width: 120px;
    color: #808089;
  }

  .content_mobile {
    width: 110px;
    color: #000000;
  }
`;

const IconVerify = `${Resources.icon.staticUrl}/images/buy-service/verified-business.svg`;

const VerifiedBox = styled.div`
  border: 1px solid var(--cement-light);
  border-radius: 4px;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 4px;
  padding: 3px 8px;
  cursor: pointer;
  z-index: 100;
  width: 200px;
  min-width: 200px;
  .icon-verify {
    width: 16px;
    height: 16px;
    margin-top: 2px;
    background-size: contain;
    background-repeat: no-repeat;
    background-image: url(${IconVerify});
  }
  ${device.down.lg`
    width: 100%;
    max-width: 100%;
    border-radius: 8px;
    padding: 6px;
  `}
`;

const ArrowRight = `${Resources.icon.staticUrl}/icons/16/arrow-right-black-bold.svg`;
export const VerifiedContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  height: 100%;
  width: calc(100% - 16px);
  .right-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    > p {
      font-size: 12px;
      font-weight: 700;
    }
    span {
      width: 16px;
      height: 16px;
      background-size: contain;
      background-repeat: no-repeat;
      background-image: url(${ArrowRight});
    }
  }

  span {
    font-size: 10px;
    font-weight: 400;
  }
`;

const NormalServices = [1, 2, 4, 128];
const UrgentService = 8;
const TopAdsService = 16;

const mapServiceName = serviceItem => {
  const serviceId = +serviceItem.service_id;
  if (NormalServices.includes(serviceId)) {
    return 'Tin thường';
  }

  if (serviceId === UrgentService) {
    return 'Tuyển gấp';
  }

  if (serviceId === TopAdsService) {
    return 'Tin TopAds';
  }

  return serviceItem.service_name;
};

export const PopupServiceHistory = ({ open, setOpen, classified }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    if (classified && classified.id) {
      getServiceHistory();
    }
  }, [classified.id]);

  const getServiceHistory = async () => {
    const resp = await manageServices.getServiceHistory({ id: classified.id });

    if (resp.success) {
      setData(resp.data.items);
    }
    setLoading(false);
  };

  return (
    <PopupWrapper>
      <Popup
        open={open}
        onClose={() => setOpen(false)}
        type={isMobile ? PopupType.pinBottom : PopupType.center}
        pinMarginTop="94px"
        scrollBody={true}
        width="677px"
        height={!isMobile ? '560px' : null}
        headerConfig={{ title: 'Lịch sử dịch vụ', hasClose: true }}
        zIndex={8001}
        body={
          <ServiceHistoryWrapper>
            {data.length == 0 ? (
              <>
                {!loading && (
                  <ErrorWrapper>
                    <img
                      src="/images/error-boundary-v2.png"
                      alt="error"
                      width={240}
                      height={240}
                    />
                    <p>Rất tiếc, bạn chưa có dịch vụ nào cả!</p>
                  </ErrorWrapper>
                )}
              </>
            ) : (
              <>
                {isMobile ? (
                  <>
                    <ServiceHistoryMobileWrapper>
                      {Object.entries(
                        data.reduce((groups, item) => {
                          const invoiceCode = item.invoice_code;
                          if (!groups[invoiceCode]) {
                            groups[invoiceCode] = [];
                          }
                          groups[invoiceCode].push(item);
                          return groups;
                        }, {})
                      )
                        .sort(([, servicesA], [, servicesB]) => {
                          return servicesB[0].id - servicesA[0].id;
                        })
                        .map(([invoiceCode, services]) => (
                          <div className="wrapper" key={invoiceCode}>
                            {/* Header cho mỗi nhóm invoice */}
                            <div className="invoice-group-header">
                              Mã hóa đơn {invoiceCode}
                            </div>

                            {/* Các services trong nhóm */}
                            {services.map((item, serviceIndex) => {
                              return (
                                <>
                                  <ServiceNameContent className="content">
                                    {mapServiceName(item)}
                                  </ServiceNameContent>
                                  <ServiceHistoryMobileHeader>
                                    <span className="title_header custom_width">
                                      Ngày bắt đầu
                                    </span>
                                    <span className="title_header custom_width">
                                      Ngày kết thúc
                                    </span>
                                    <span className="title_header custom_width">
                                      Ngày còn lại
                                    </span>
                                  </ServiceHistoryMobileHeader>
                                  <ServiceHistoryContentWrapper key={item.id}>
                                    <ServiceHistoryContentMobile>
                                      <span className="content content_mobile">
                                        {item.start_date_display}
                                      </span>
                                      <span className="content content_mobile">
                                        {item.end_date_display}
                                      </span>{' '}
                                      <span className="content content_mobile">
                                        {/* {calculateRemainingTime(item.end_date)} */}
                                        {item?.remain_days_display}
                                      </span>
                                    </ServiceHistoryContentMobile>
                                    {/* Line separator giữa các services trong cùng 1 group */}
                                    {serviceIndex !== services.length - 1 && (
                                      <LineGrey height="1px" />
                                    )}
                                  </ServiceHistoryContentWrapper>
                                </>
                              );
                            })}
                          </div>
                        ))}
                    </ServiceHistoryMobileWrapper>
                  </>
                ) : (
                  <>
                    {Object.entries(
                      data.reduce((groups, item) => {
                        const invoiceCode = item.invoice_code;
                        if (!groups[invoiceCode]) {
                          groups[invoiceCode] = [];
                        }
                        groups[invoiceCode].push(item);
                        return groups;
                      }, {})
                    )
                      .sort(([, servicesA], [, servicesB]) => {
                        return servicesB[0].id - servicesA[0].id;
                      })
                      .map(([invoiceCode, services]) => (
                        <div className="wrapper" key={invoiceCode}>
                          {/* Header cho mỗi nhóm invoice */}
                          <div className="invoice-group-header">
                            Mã hóa đơn {invoiceCode}
                          </div>
                          <ServiceHistoryHeader>
                            <span className="title_header custom_width">
                              Tên dịch vụ
                            </span>
                            <span className="title_header custom_width">
                              Ngày bắt đầu
                            </span>
                            <span className="title_header custom_width">
                              Ngày kết thúc
                            </span>
                            <span className="title_header custom_width">
                              Ngày còn lại
                            </span>
                          </ServiceHistoryHeader>
                          <div style={{ padding: '0px 16px 16px 16px' }}>
                            {/* Các services trong nhóm */}
                            {services.map(item => {
                              return (
                                <>
                                  <ServiceHistoryContentWrapper key={item.id}>
                                    <ServiceHistoryContent>
                                      <span className="content custom_width">
                                        {mapServiceName(item)}
                                      </span>
                                      <span className="content custom_width">
                                        {item.start_date_display}
                                      </span>
                                      <span className="content custom_width">
                                        {item.end_date_display}
                                      </span>{' '}
                                      <span className="content custom_width">
                                        {item?.remain_days_display}
                                      </span>
                                    </ServiceHistoryContent>
                                  </ServiceHistoryContentWrapper>
                                </>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                  </>
                )}
              </>
            )}
          </ServiceHistoryWrapper>
        }
      />
    </PopupWrapper>
  );
};

export const ViewBoxVerifyBusiness = () => {
  const router = useRouter();

  const handleVerifiedBusiness = () => {
    router.push(Resources.pages.manageBusiness);
  };

  return (
    <>
      <VerifiedBox onClick={handleVerifiedBusiness}>
        <span className="icon-verify"></span>
        <VerifiedContent>
          <div className="right-content">
            <p>Xác minh doanh nghiệp</p>
            <span className="arrow-right"></span>
          </div>

          <span>Tặng đến x35 lượt mở khoá hồ sơ</span>
        </VerifiedContent>
      </VerifiedBox>
    </>
  );
};

const BoxErrorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  background-color: #fafafa;
  border-radius: 8px;
  width: 100%;
`;

const BoxErrorTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  > span {
    font-weight: 600;
    font-size: 14px;
    line-height: 150%;
    color: #bf1d28;

    ${device.down.md`
      font-size: 12px;
    `}
  }
`;

const BoxErrorContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  > span,
  li {
    font-size: 14px;
    line-height: 22px;
    ${device.down.md`
      font-size: 12px;
    `}
  }

  > li {
    margin-left: 10px;
  }

  .list {
    li {
      font-size: 14px;
      line-height: 22px;
      color: #001018;
      margin-left: 10px;
      ${device.down.md`
        font-size: 12px;
      `}
    }
  }
`;

const TextLink = styled.div`
  font-size: 14px;
  line-height: 150%;
  text-decoration: underline;
  text-decoration-style: solid;
  color: #003a9b;
  width: fit-content;
  cursor: pointer;
  ${device.down.md`
      font-size: 12px;
    `}
`;

const BodyErrorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px;

  .title {
    font-size: 14px;
    line-height: 20px;
    color: #001018;
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 14px;
    .error-text {
      color: #bf1d28;
      font-weight: 600;
    }

    .list {
      ul {
        margin-left: 24px;
        li {
          font-size: 14px;
          font-weight: 400;
          line-height: 20px;
          color: #001018;
          margin-bottom: 8px;
        }
      }

      p {
        line-height: 20px;
      }
    }

    > a {
      text-decoration: underline;
      color: #003a9b;
      width: fit-content;
    }
  }

  .contact {
    font-style: italic;
  }

  ${device.down.md`
    padding: 16px;
  `}
`;

const ButtonFooterWrapper = styled.div`
  display: flex;
  gap: 10px;
  ${device.down.md`
    width: 100%;
  `}
`;

export const BoxError = ({ message, item }) => {
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();
  const router = useRouter();
  const [openErrorPopup, setOpenErrorPopup] = useState(false);
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (openErrorPopup) {
      let newPhone = '028 7300 1234 - 024 7300 1234';
      if (self.manage_by > 0) {
        newPhone = self.manage_mobile;
      } else if (self.crm_lead_by > 0) {
        newPhone = self.crm_lead_mobile;
      }
      setPhone(newPhone);
    }
  }, [openErrorPopup]);

  const handleClickButton = async (item, type) => {
    if (type === 'new') {
      const resp = await classifiedServices.postingCheckBlock({ site_id: 3 });
      if (resp.success) {
        router.push(Resources.pages.postingFlow);
      } else {
        toast.error(
          resp.error?.message ||
            'Vượt quá 10 tin chưa mua dịch vụ. Tài khoản của bạn bị khóa đăng tin.'
        );
      }
    } else {
      let newUrl = '';
      if (item.source_id == Constant.sourceId.mbn) {
        newUrl = `${Resources.mbnPages.addPost}#id=${item.id}`;
      } else {
        newUrl = `${Resources.pages.postingFlow}#id=${item.id}`;
      }

      window.location.href = newUrl;
    }
  };

  return (
    <>
      <BoxErrorWrapper>
        <BoxErrorTitle>
          <img src="/icons/error-icon.svg" alt="" width={24} height={24} />
          <span>Tin không được hiển thị</span>
        </BoxErrorTitle>
        <BoxErrorContent>
          <div
            className="list"
            dangerouslySetInnerHTML={{ __html: item.first_error_message }}
          />
          <span>Bạn có thể sửa tin để được duyệt lại và hiển thị</span>
        </BoxErrorContent>
        <TextLink onClick={() => setOpenErrorPopup(true)}>
          Xem chi tiết lỗi vi phạm
        </TextLink>
      </BoxErrorWrapper>

      {openErrorPopup && (
        <Popup
          open
          onClose={() => setOpenErrorPopup(false)}
          width="600px"
          type={isMobile ? PopupType.pinBottom : PopupType.center}
          pinMarginTop="50px"
          headerConfig={{ title: 'Chi tiết lỗi vi phạm' }}
          body={
            <BodyErrorWrapper>
              <span className="title">
                Để đảm bảo chất lượng tin đăng tốt cho người dùng, chúng tôi từ
                chối hiển thị với các tin đăng vi phạm quy định
              </span>
              <div className="content">
                <div
                  className="list"
                  dangerouslySetInnerHTML={{ __html: message }}
                />
                <a
                  className="title"
                  href="https://vieclam.net/blog/dieu-khoan-su-dung-21319/"
                  target="_blank"
                >
                  Xem chi tiết quy định
                </a>
              </div>
              <LineHR />
              <div>
                <p className="title">
                  Bạn có thể <b>sửa lỗi và nâng cao chất lượng</b> tin đăng bằng
                  cách:
                </p>
                <li className="title">Xóa các nội dung vi phạm quy định</li>
                <li className="title">Tin đăng phải đúng chính tả, cú pháp</li>
                <li className="title">
                  Không đăng tải nội dung sai sự thật, không có thật
                </li>
                <li className="title">
                  Điều chỉnh / tạo thông tin doanh nghiệp nếu là tin tuyển dụng
                </li>
                <li className="title">
                  Thêm các nội dung mô tả cụ thể về bất động sản, công việc, món
                  hàng muốn giao dịch
                </li>
                <li className="title">Thêm hình ảnh minh họa</li>
              </div>
              <span className="contact title">
                *Liên hệ nhân viên chăm sóc: {phone} để được hỗ trợ
              </span>
            </BodyErrorWrapper>
          }
          footerStyle={
            !isMobile
              ? {
                  borderTop: 'none',
                  padding: '0',
                  justifyContent: 'flex-end',
                  padding: '0 16px 16px 0'
                }
              : { justifyContent: 'center' }
          }
          footer={
            <ButtonFooterWrapper>
              <Button
                variant={ButtonVariant.outlineDarker}
                style={{ width: isMobile && '100%' }}
                onClick={() => handleClickButton(item, 'new')}
              >
                Đăng tin mới
              </Button>
              <Button
                variant={ButtonVariant.solidDarker}
                style={{ width: '100%' }}
                onClick={() => handleClickButton(item, 'edit')}
              >
                Sửa tin
              </Button>
            </ButtonFooterWrapper>
          }
        />
      )}
    </>
  );
};
