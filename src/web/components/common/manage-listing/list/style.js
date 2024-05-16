import { Resources } from '@/resources';
import {
  RankInfo,
  VLNServices,
  bodyOverflow,
  formatDate,
  getServiceName,
  toCommas,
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
import { userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import queryString from 'query-string';
import Table from '../../table';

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

  ${device.down.md`
    width: 100%;
  `}
`;

const ButtonsClassified = ({
  item,
  fetchAfterAction,
  classified,
  updateDataTracking,
  setActivePushAuto,
  setActiveDescribe,
  setSelectedClassified,
  setDataDescribe,
  setActiveHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    }
  } = useAppContext();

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
      setShowPushClassified(true);
      if (setSelectedClassified) {
        setSelectedClassified(classified);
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
    const resp = await manageServices.showClassified(classified.id);

    if (resp.success) {
      toast.success(`${item.label} thành công`);
      fetchAfterAction();
      updateDataTracking(classified.id);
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
        userId: self.id,
        userType: RankInfo[loyalty?.loyalty_id]?.title || ''
      })
    );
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
            setCommands={setCommands}
            classified={classified}
            expand={showPushClassified}
            setExpand={setShowPushClassified}
            updateDataTracking={updateDataTracking}
            width="240px"
            setDataDescribe={setDataDescribe}
            setActivePushAuto={setActivePushAuto}
            setActiveDescribe={setActiveDescribe}
            setActiveHistory={setActiveHistory}
            setIsOpenConfirmBox={setIsOpenConfirmBox}
            setInfoConfirmBox={setInfoConfirmBox}
            trackingUpJob={trackingUpJob}
          />
        )}
      </ButtonWrapper>

      {showPushClassified && isMobile && (
        <RenderExpandMobile
          commands={commands}
          setCommands={setCommands}
          classified={classified}
          expand={showPushClassified}
          setExpand={setShowPushClassified}
          updateDataTracking={updateDataTracking}
          width="240px"
          setDataDescribe={setDataDescribe}
          setActivePushAuto={setActivePushAuto}
          setActiveDescribe={setActiveDescribe}
          setActiveHistory={setActiveHistory}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          setInfoConfirmBox={setInfoConfirmBox}
          trackingUpJob={trackingUpJob}
        />
      )}
    </>
  );
};

export const RenderButtonsClassified = ({
  item,
  fetchAfterAction,
  updateDataTracking,
  setActivePushAuto,
  setActiveDescribe,
  setSelectedClassified,
  setDataDescribe,
  setActiveHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  categoryConfig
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
              setActivePushAuto={setActivePushAuto}
              setActiveDescribe={setActiveDescribe}
              setSelectedClassified={setSelectedClassified}
              setDataDescribe={setDataDescribe}
              setActiveHistory={setActiveHistory}
              setIsOpenConfirmBox={setIsOpenConfirmBox}
              setInfoConfirmBox={setInfoConfirmBox}
              categoryConfig={categoryConfig}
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

const defaultConfirmBox = {
  image: '',
  title: '',
  onConfirm: () => {}
};

const RenderExpand = ({
  commands,
  setCommands,
  setExpand,
  expand,
  classified,
  fetchAfterAction,
  updateDataTracking,
  width,
  setDataDescribe,
  setActivePushAuto,
  setActiveDescribe,
  setActiveHistory,
  setActiveServiceHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  trackingUpJob
}) => {
  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (expand) {
      setExpand(false);
    }
  });

  const handleClickButton = item => {
    switch (item.code) {
      case keyCode.edit:
        window.open(`${Resources.mbnPages.addPost}#id=${classified.id}`);
        break;

      case keyCode.hide:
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

      case keyCode.upFree:
      case keyCode.upNow: {
        pushClassified();
        if (trackingUpJob) {
          trackingUpJob(item);
        }
        break;
      }

      case keyCode.upHistory:
        setActiveHistory(true);
        break;

      case keyCode.upBuy: {
        setActivePushAuto(true);
        if (trackingUpJob) {
          trackingUpJob(item);
        }
        break;
      }

      case keyCode.service:
        setActiveServiceHistory(true);
        break;

      default:
        toastUnimplementFeature();
        break;
    }
  };

  const pushClassified = async () => {
    const resp = await manageServices.pushClassified({ id: classified.id });

    if (resp.success) {
      if (resp.data.is_popup) {
        setDataDescribe(resp.data);
        setActiveDescribe(true);
      } else {
        toast.success(resp.data.message);
        updateDataTracking(classified.id);
        let temp = [...commands];
        let newList = temp.filter(e => e.code !== 'up_free_now');
        newList.unshift({
          code: 'up_now',
          disabled: false,
          inline: false,
          label: 'Đẩy tin ngay',
          popup: false
        });
        setCommands(newList);

        setExpand(false);
      }
    }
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

  ${device.down.md`
    width: 30%;
  `}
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
  setCommands,
  expand,
  setExpand,
  classified,
  fetchAfterAction,
  updateDataTracking,
  setDataDescribe,
  setActivePushAuto,
  setActiveDescribe,
  setActiveHistory,
  setActiveServiceHistory,
  setIsOpenConfirmBox,
  setInfoConfirmBox,
  trackingUpJob
}) => {
  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (expand) {
      setExpand(false);
    }
  });

  useEffect(() => {
    bodyOverflow(expand);
    return () => bodyOverflow(false);
  }, [expand]);

  const handleClickButton = item => {
    switch (item.code) {
      case keyCode.edit:
        window.open(`${Resources.mbnPages.addPost}#id=${classified.id}`);
        break;

      case keyCode.hide:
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

      case keyCode.upFree:
      case keyCode.upNow: {
        pushClassified();

        if (trackingUpJob) {
          trackingUpJob(item);
        }
        break;
      }

      case keyCode.upHistory:
        setActiveHistory(true);
        setExpand(false);
        break;

      case keyCode.upBuy: {
        setActivePushAuto(true);
        setExpand(false);

        if (trackingUpJob) {
          trackingUpJob(item);
        }
        break;
      }

      case keyCode.service:
        setActiveServiceHistory(true);
        break;

      default:
        toastUnimplementFeature();
        break;
    }
  };

  const pushClassified = async () => {
    const resp = await manageServices.pushClassified({ id: classified.id });

    if (resp.success) {
      if (resp.data.is_popup) {
        setDataDescribe(resp.data);
        setActiveDescribe(true);
        setExpand(false);
      } else {
        toast.success(resp.data.message);
        updateDataTracking(classified.id);
        let temp = [...commands];
        let newList = temp.filter(e => e.code !== 'up_free_now');
        newList.unshift({
          code: 'up_now',
          disabled: false,
          inline: false,
          label: 'Đẩy tin ngay',
          popup: false
        });
        setCommands(newList);

        setExpand(false);
      }
    }
  };

  const onCloseExpand = () => {
    setExpand(false);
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
  setInfoConfirmBox
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [expand, setExpand] = useState(false);

  const handleExpand = () => {
    setExpand(true);
    if (setSelectedClassified) {
      setSelectedClassified(classified);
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
            width="215px"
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
  setInfoConfirmBox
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
        />
      );
    }
  }
};

const ClassifiedBadgeWrapper = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  padding: 4px 16px;
  border-radius: 0px 4px 0px 4px;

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

export const ClassifiedBadge = serviceId => {
  if (serviceId.serviceId > 0)
    return (
      <ClassifiedBadgeWrapper serviceId={serviceId.serviceId}>
        <span>{Constant.badgeServicesManager[serviceId.serviceId]?.label}</span>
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

const BodyPushClassified = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  .amount {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  .image_push_now {
    max-width: calc(480px - 32px);

    ${device.down.md`
      max-width: calc(100vw - 32px);
    `}
  }
`;

const BodySucceedWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const BodySucceedHeaderWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 12px 12px 0 0;
`;

export const PopupDescribe = ({
  activeDescribe,
  setActiveDescribe,
  dataDescribe,
  classified,
  updateDataTracking,
  setIsBuySucceed,
  setActiveTab,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();

  const [isNotEnoughMoney, setIsNotEnoughMoney] = useState(false);
  const [loading, setLoading] = useState(false);

  const trackingPurchasePush = invoice => {
    const discount = `${dataDescribe.discount}%`;

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: invoice.code,
        value: invoice.amount,
        currency: 'VND',
        coupon: '',
        service_type: Constant.upService.name, // Cannot null or not set, need to use this value to differentiate orders
        current_service: getServiceName(classified.service_id), // Cannot null or not set, need to use this value to differentiate orders
        userId: self.id,
        userType: RankInfo[loyalty?.loyalty_id]?.title || '',
        discount,
        number_of_push_posting: 1,
        number_of_day_push_posting: 1,
        items: [
          {
            item_id: Constant.upService.id,
            item_name: Constant.upService.name,
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            item_variant: null,
            discount,
            item_list_id: null,
            item_list_name: null,
            price: invoice.amount
          }
        ]
      }
    });
  };

  const pushNow = async () => {
    setLoading(true);
    const day = new Date();
    let hour = day.getHours();
    let params = {
      up_days: 1,
      job_up_times: [[hour + 1]],
      quantity: dataDescribe.quantity,
      classified_id: dataDescribe.classified_id,
      service_date: day.toISOString().split('T')[0],
      description: classified.title
    };

    const resp = await manageServices.buyService(params);

    if (resp.success) {
      trackingPurchasePush(resp.data);

      const self = await userServices.getSelf();
      if (self.success) {
        dispatch({
          type: userAction.LOGIN,
          payload: { self: self.data }
        });
      }

      const account = await userServices.getAccount();
      if (account.success) {
        dispatch({
          type: userAction.SET_ACCOUNT,
          payload: { account: account.data }
        });
      }

      updateDataTracking(classified.id);
      setIsBuySucceed(true);
      setActiveDescribe(false);
      setLoading(false);
      setActiveTab('pushed');
    } else {
      if (resp.error.code == 'account_balance_is_not_enough') {
        setIsNotEnoughMoney(true);
      } else {
        toast.error(resp.error.message);
      }
    }
  };

  const handleOtherPayment = () => {
    const hash = queryString.parse(location.hash);
    hash.classified_id = classified.id;
    hash.action = 'push_now';

    const returnUrl = `${Resources.url.rootUrl}${
      router.pathname
    }#${queryString.stringify(hash)}`;

    router.push(Resources.mbnPages.deposit({ returnUrl, is_vln: 1 }));
  };

  const renderFooter = () => (
    <>
      <Button
        variant={ButtonVariant.solidBlue}
        onClick={pushNow}
        disabled={loading}
      >
        <span>
          Thanh toán{' '}
          {dataDescribe.final_amount > 0 &&
            `${toCommas(dataDescribe.final_amount)} Đ`}
        </span>
      </Button>
    </>
  );

  return (
    <>
      <Popup
        open={activeDescribe}
        onClose={() => setActiveDescribe(false)}
        closeWhenClickOutside={false}
        type={isMobile ? PopupType.pinBottomCustom : PopupType.center}
        height={!isMobile ? '540px' : '100%'}
        width="480px"
        headerConfig={{ title: 'Đẩy tin ngay', hasClose: true }}
        footer={renderFooter()}
        body={
          <BodyPushClassified>
            <img
              src="/images/push-classified/up-now.gif"
              alt=""
              className="image_push_now"
            />
            <div
              dangerouslySetInnerHTML={{ __html: dataDescribe.description }}
            />

            <LineGrey height="1px" />

            <AmountWrapper>
              <TitlePush>Chi tiết thanh toán</TitlePush>
              <AmountItemWrapper>
                <AMountItem>
                  <span className="amount">Tổng số lượt đẩy</span>
                  <span className="amount">{dataDescribe.quantity} lượt</span>
                  {/* <Discount>
                    <span className="amount discount">
                      {toCommas(dataDescribe.amount)} đ
                    </span>
                    <span className="amount-total">
                      {toCommas(dataDescribe.final_amount)} đ
                    </span>
                  </Discount> */}
                </AMountItem>

                <AMountItem>
                  <span className="amount">Đơn giá</span>
                  <Discount>
                    <span className="amount">
                      {toCommas(dataDescribe.amount)} đ
                    </span>
                  </Discount>
                </AMountItem>

                <AMountItem>
                  <DiscountPercentWrapper>
                    <span className="amount">Khuyến mãi hiện tại</span>
                    {dataDescribe.discount > 0 && (
                      <span className="percent">-{dataDescribe.discount}%</span>
                    )}
                  </DiscountPercentWrapper>

                  <span className="amount">
                    {dataDescribe.final_amount > 0 &&
                      `-${toCommas(
                        dataDescribe.amount - dataDescribe.final_amount
                      )} đ`}
                  </span>
                </AMountItem>

                <AMountItem>
                  <span className="amount-total-title">Thành tiền</span>
                  <span className="amount-total">
                    {toCommas(dataDescribe.final_amount)} đ
                  </span>
                </AMountItem>
              </AmountItemWrapper>
            </AmountWrapper>
          </BodyPushClassified>
        }
      />

      {isNotEnoughMoney && (
        <Popup
          open={isNotEnoughMoney}
          closeWhenClickOutside={false}
          isSubModal={true}
          type={PopupType.center}
          width="344px"
          height="217px"
          body={
            <NotEnoughMoney
              onClose={() => setIsNotEnoughMoney(false)}
              handleOtherPayment={handleOtherPayment}
            />
          }
        />
      )}
    </>
  );
};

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
  justify-content: center;
  background-color: #ecedef;
  height: 53px;
  padding: 8px;
  border-radius: 8px;

  .header {
    width: 200px;
    height: 37px;
    text-align: center;
    padding-top: 8px;
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    border-radius: 4px;
    cursor: pointer;
  }

  .active {
    box-shadow: -1px -1px 1px 0px #00000014;
    background-color: #ffffff;
  }

  ${device.down.md`
    height: 41px;
    padding: 6px;

    .header {
      width: 100%;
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

const BodyHistoryContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${props => props.isPadding && '0 12px'};

  span {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

const columnsWaitingPush = [
  { id: 'index', type: 'index', label: 'STT', align: 'center' },
  { id: 'up_time', label: 'Thời gian', align: 'center' },
  { id: 'up_date', label: 'Ngày', align: 'center' }
];

const columnsCompletedPush = [
  { id: 'up_time', label: 'Thời gian', align: 'center' },
  { id: 'up_date', label: 'Ngày', align: 'center' }
];

export const PopupHistory = ({
  open,
  setOpen,
  classified,
  activeTab,
  setActiveTab
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [data, setData] = useState({});

  //--------------------Effects---------------------
  useEffect(() => {
    getHistoryData();
  }, []);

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
      type={isMobile ? PopupType.pinBottomCustom : PopupType.center}
      height={!isMobile ? '540px' : '100%'}
      width="480px"
      headerConfig={{
        title: 'Lịch đẩy tin',
        hasClose: true
      }}
      body={
        <BodyHistoryWrapper>
          <BodyHistoryTabs>
            <span
              className={`header ${activeTab === 'waiting_push' && 'active'}`}
              onClick={() => handleTabs('waiting_push')}
            >
              Lịch chờ đẩy
            </span>
            <span
              className={`header ${activeTab === 'pushed' && 'active'}`}
              onClick={() => handleTabs('pushed')}
            >
              Lịch đã đẩy
            </span>
          </BodyHistoryTabs>

          <BodyHistoryContentWrapper>
            {activeTab === 'waiting_push' ? (
              <>
                {data.waiting?.length > 0 ? (
                  <Table rows={data.waiting} columns={columnsWaitingPush} />
                ) : (
                  <NotfoundWrapper>
                    <img
                      src="/images/notfound.png"
                      alt=""
                      width={165}
                      height={165}
                    />
                    <span className="content_error">Không có lượt đẩy tin</span>
                    <span className="notify">
                      * Lịch sử chỉ ghi nhận 30 ngày gần nhất
                    </span>
                  </NotfoundWrapper>
                )}
              </>
            ) : (
              <>
                {data.completed?.length > 0 ? (
                  <Table rows={data.completed} columns={columnsCompletedPush} />
                ) : (
                  <NotfoundWrapper>
                    <img
                      src="/images/notfound.png"
                      alt=""
                      width={165}
                      height={165}
                    />
                    <span className="content_error">Không có lượt đẩy tin</span>
                    <span className="notify">
                      * Lịch sử chỉ ghi nhận 30 ngày gần nhất
                    </span>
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
  gap: 16px;

  .content_error,
  .notify {
    font-family: Arial;
    font-size: 12px;
    line-height: 18px;
  }

  .notify {
    color: #64646d;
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

const PriceTableWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  .title_price_table {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

export const PopupPushAuto = ({
  open,
  setOpen,
  classified,
  updateDataTracking,
  setIsBuySucceed,
  setActiveTab,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();
  // Muốn điều chỉnh số lượng mặc định thì điều chỉnh defaulQuantity
  const defaultQuantity = 3;

  const [countDays, setCountDays] = useState(1);
  const [quantity, setQuantity] = useState(defaultQuantity);
  const [option, setOption] = useState({});
  const [upOptions, setUpOptions] = useState([]);
  const [upQuantity, setUpQuantity] = useState(0);
  const [totalPush, setTotalPush] = useState(0);
  const [upTimes, setUpTimes] = useState([]);
  const [isNotEnoughMoney, setIsNotEnoughMoney] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const [discountPrice, setDiscountPrice] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [openPushHistoryExpected, setOpenPushHistoryExpected] = useState(false);
  const [openPriceTable, setOpenPriceTable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataHistory, setDataHistory] = useState([]);

  //----------------Effects-------------------
  useEffect(() => {
    if (classified) {
      getOptions(classified.id);
    }
  }, [classified]);

  useEffect(() => {
    if (option && option.max_up_days) {
      setCountDays(option.max_up_days);
    }
  }, [option, option.max_up_days]);

  useEffect(() => {
    getUpOptions();
  }, [option]);

  useEffect(() => {
    if (option) {
      calcPrice(option, upQuantity);
    }
  }, [upQuantity, countDays, option]);

  useEffect(() => {
    if (
      countDays > 0 &&
      quantity > 0 &&
      upOptions.length > 0 &&
      option.service_end
    ) {
      const upTimes = generateUpTimes(quantity, countDays, option.service_end);

      let upQuantity = 0;
      upTimes.forEach(upTime => {
        upQuantity += upTime.length;
      });

      // sort theo khung giờ từ nhỏ -> lớn
      const sortUptimes = upTimes.map(upTime => {
        const sort = upTime.sort(function (a, b) {
          return a - b;
        });
        return sort;
      });

      setUpQuantity(upQuantity);
      setTotalPush(countDays * quantity);
      setUpTimes(sortUptimes);
    }
  }, [countDays, quantity, option.service_end, upOptions]);

  useEffect(() => {
    getHistoryData();
  }, []);

  //----------------Functions-------------------
  const getHistoryData = async () => {
    const resp = await manageServices.getHistoryPush({ id: classified.id });

    if (resp.success) {
      setDataHistory(resp.data.waiting);
    }
  };

  const onMinus = () => {
    setCountDays(prev => prev - 1);
  };

  const onPlus = () => {
    setCountDays(prev => prev + 1);
  };

  const getBeginOfDay = date => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  };

  /**
   * Lấy danh sách giờ ngẫu nhiên trong các khung giờ hợp lệ.
   */
  const getAvailableUpTimes = (startHour, endHour, upAt) => {
    const times = [];

    for (const upOption of upOptions) {
      if (
        startHour < upOption.start &&
        upOption.end < endHour &&
        upAt < upOption.start
      ) {
        const r = getRandomInt(upOption.end + 1, upOption.start + 1);
        times.push(r);
      }
    }

    return times;
  };

  function getRandomInt(max, min = 0) {
    return Math.floor(Math.random() * (max - min) + min);
  }

  const getUpOption = hour =>
    upOptions.find(u => u.start < hour && hour <= u.end);

  /**
   * Tạo danh sách lịch đẩy theo ngày.
   * @param {*} upCount Số lượt đẩy/ngày.
   * @param {*} availableTimes Khung giờ trống trong ngày. Ngày đầu now->24h, ngày hết hạn 0->end_hour, ngày còn lại full lịch.
   * @param {*} hasFirstUp Lượt đẩy đầu tiên trong toàn bộ lịch đẩy (có thể không phải ngày đầu tiên).
   * @param {*} histories Lịch chờ đẩy trong ngày.
   * @returns
   */
  const generateUpTimePerDay = (
    upCount,
    availableTimes,
    hasFirstUp,
    histories
  ) => {
    let times = [];
    if (upCount >= availableTimes.length) {
      times = [...availableTimes];
    } else {
      const temp = [...availableTimes];
      const upHourHistories = histories.map(u => u.up_hour);

      // Lấy ra khung giờ còn trống không trùng lịch chờ đẩy.
      const availableTimesRemoveHistory = temp.filter(availableTime => {
        const availableTimeUpOption = getUpOption(availableTime);
        return (
          upHourHistories.length === 0 ||
          upHourHistories.some(
            t2 => getUpOption(t2)?.id !== availableTimeUpOption?.id
          )
        );
      });

      for (let count = 0; count < upCount && temp.length > 0; count++) {
        const randomIndex = getRandomInt(temp.length);

        // Check tổng lượt đẩy trong ngày (lịch chờ đẩy + số lượt đẩy đã chọn) so với số khung giờ có thể đẩy trong ngày.
        // tổng > số khung giờ: có khung giờ đẩy nhiều lần.
        const sumUpCount = upHourHistories.length + upCount;
        if (sumUpCount > availableTimes.length) {
          // Check sẽ lấy khung giờ trống gần nhất trong lượt đầu tiên. khi mua dịch vụ và random các khung giờ còn lại
          if (hasFirstUp && count == 0) {
            times.push(temp[0]);
            temp.splice(0, 1);
          } else {
            times.push(temp[randomIndex]);
            temp.splice(randomIndex, 1);
          }
        } else {
          // tổng <= số khung giờ: fill vào khung giờ trống.
          if (availableTimesRemoveHistory.length > 0) {
            // Check sẽ lấy khung giờ trống gần nhất trong ngày và random các khung giờ còn lại
            if (count == 0) {
              times.push(availableTimesRemoveHistory[0]);
              availableTimesRemoveHistory.splice(0, 1);
            } else {
              const randomIndex2 = getRandomInt(
                availableTimesRemoveHistory.length,
                0
              );
              times.push(availableTimesRemoveHistory[randomIndex2]);
              availableTimesRemoveHistory.splice(randomIndex2, 1);
            }
          }
        }
      }
    }

    return times;
  };

  const getUpTimesPerDayByHistory = day => {
    const upAtHistorys = dataHistory.filter(
      item => new Date(item.up_at).getDate() == new Date(day).getDate()
    );

    return upAtHistorys.map(item => ({
      ...item,
      up_hour: new Date(item.up_at).getHours()
    }));
  };

  const generateUpTimes = (upsPerDay, upDays, serviceEnd) => {
    const upTimes = [];
    let upTimesPerDayByHistory = [];
    const upAt = new Date().getHours();
    const endDate = new Date(serviceEnd);

    let availableTimes = [];

    let day = new Date();
    const now = new Date();
    let dayCount = 1;

    let hasFirstUp = false;

    while (
      getBeginOfDay(day) <= getBeginOfDay(serviceEnd) &&
      dayCount <= upDays
    ) {
      const isFirstDay = getBeginOfDay(now) === getBeginOfDay(day);
      const isEndOfService = getBeginOfDay(day) === getBeginOfDay(serviceEnd);
      // Ngày hết hạn dịch vụ cho phép up đến giờ hết hạn.
      if (isEndOfService) {
        availableTimes = getAvailableUpTimes(0, endDate.getHours(), 0);
      } else if (isFirstDay) {
        // Ngày đầu tiên cho phép up từ now -> cuối ngày.
        availableTimes = getAvailableUpTimes(upAt, 24, upAt);
      } else {
        // Các ngày còn lại đc phép up tối đa khung giờ.
        let t = [];
        for (const upOption of upOptions) {
          const r = getRandomInt(upOption.end + 1, upOption.start + 1);
          t.push(r);
        }
        availableTimes = [...t];
      }

      if (isFirstDay) {
        hasFirstUp = availableTimes.length > 0;
      } else if (dayCount === 2 && !hasFirstUp) {
        hasFirstUp = true;
      } else {
        hasFirstUp = false;
      }

      if (availableTimes.length > 0) {
        upTimesPerDayByHistory = getUpTimesPerDayByHistory(day);
        upTimes.push(
          generateUpTimePerDay(
            upsPerDay,
            availableTimes,
            hasFirstUp,
            upTimesPerDayByHistory
          )
        );
      } else if (isFirstDay) {
        // Không có lịch đẩy.
        upTimes.push(null);
      }

      day.setDate(day.getDate() + 1);
      dayCount++;
    }

    return upTimes;
  };

  const getOptions = async id => {
    const resp = await manageServices.getOptionPush({ id: id });

    if (resp.success) {
      setOption(resp.data);

      if (resp.data.message) {
        toast.error(resp.data.message);
        setOpen(false);
      }
    }
  };

  const getUpOptions = () => {
    if (option) {
      const arr = [];
      option.up_options?.map(e => arr.push(e));
      setUpOptions(arr);
    }
  };

  const trackingPurchasePush = (
    invoice,
    upQuantities,
    upDays,
    servicePrice
  ) => {
    const discount = `${servicePrice.discount}%`;

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: invoice.code,
        value: invoice.amount,
        currency: 'VND',
        coupon: '',
        service_type: Constant.upService.name, // Cannot null or not set, need to use this value to differentiate orders
        current_service: getServiceName(classified.service_id), // Cannot null or not set, need to use this value to differentiate orders
        userId: self.id,
        userType: RankInfo[loyalty?.loyalty_id]?.title || '',
        discount,
        number_of_push_posting: upQuantities,
        number_of_day_push_posting: upDays,
        items: [
          {
            item_id: Constant.upService.id,
            item_name: Constant.upService.name,
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            item_variant: null,
            discount,
            item_list_id: null,
            item_list_name: null,
            price: invoice.amount
          }
        ]
      }
    });
  };

  const buyPushAuto = async () => {
    const upTimesAfterCalc = generateUpTimes(
      quantity,
      countDays,
      option.service_end
    );

    if (upTimes[0].length !== upTimesAfterCalc[0].length) {
      toast.warning('Đã quá thời gian thanh toán');
      setOpen(false);
      return;
    }

    setLoading(true);
    const service = option.service_prices.find(
      i => i.quantity_from <= upQuantity && upQuantity <= i.quantity_to
    );
    if (!service) {
      console.error('Không tìm thấy bảng giá');
      return;
    }

    let params = {
      up_days: countDays,
      job_up_times: upTimes,
      service_id: option.service_id,
      quantity: upQuantity,
      amount: service.amount,
      classified_id: classified.id,
      description: classified.title
    };

    const resp = await manageServices.buyService(params);

    if (resp.success) {
      trackingPurchasePush(resp.data, resp.data.quantity, countDays, service);

      const self = await userServices.getSelf();
      if (self.success) {
        dispatch({
          type: userAction.LOGIN,
          payload: { self: self.data }
        });
      }

      const account = await userServices.getAccount();
      if (account.success) {
        dispatch({
          type: userAction.SET_ACCOUNT,
          payload: { account: account.data }
        });
      }

      updateDataTracking(classified.id);
      setOpen(false);
      setIsBuySucceed(true);
      setLoading(false);
      setActiveTab('waiting_push');
    } else if (resp.error.code == 'account_balance_is_not_enough') {
      setIsNotEnoughMoney(true);
    }
  };

  const calcPrice = (option, quantity) => {
    const service = option.service_prices?.find(
      e => e.quantity_from <= quantity && quantity <= e.quantity_to
    );

    if (service) {
      setTotalAmount(service.final_amount * quantity);
      setDiscountPrice(service.amount * (service.discount / 100) * quantity);
      setDiscountPercent(service.discount);
    } else {
      setTotalAmount(0);
      setDiscountPrice(0);
      setDiscountPercent(0);
    }
  };

  const handleOtherPayment = () => {
    const hash = queryString.parse(location.hash);
    hash.classified_id = classified.id;
    hash.action = 'push_auto';

    const returnUrl = `${Resources.url.rootUrl}${
      router.pathname
    }#${queryString.stringify(hash)}`;

    router.push(Resources.mbnPages.deposit({ returnUrl, is_vln: 1 }));
  };

  const getNextDate = day => {
    return new Date().getTime() + parseInt(day) * 24 * 60 * 60 * 1000;
  };

  const renderFooter = () => (
    <Button
      variant={ButtonVariant.solidBlue}
      onClick={buyPushAuto}
      disabled={totalAmount === 0 || loading}
    >
      <span>Thanh toán {totalAmount > 0 && `${toCommas(totalAmount)}Đ`}</span>
    </Button>
  );

  const columnsPriceTable = [
    {
      id: 'buy_turn',
      label: 'Số lượt mua',
      align: 'center',
      render: (item, index) => (
        <span>
          {index !== option.service_prices.length - 1 ? (
            <span>
              {item.quantity_from} - {item.quantity_to} lượt
            </span>
          ) : (
            <span>{item.quantity_from} lượt trở lên</span>
          )}
        </span>
      )
    },
    {
      id: 'discount',
      label: 'Giảm giá',
      align: 'center',
      render: item => <span>{item.discount}%</span>
    },
    {
      id: 'final_amount',
      label: 'Thành tiền',
      align: 'center',
      render: item => <span>{toCommas(item.final_amount)}/lượt</span>
    }
  ];

  if (option.max_up_days > 0) {
    return (
      <>
        <Popup
          open={open}
          onClose={() => setOpen(false)}
          scrollBody={true}
          closeWhenClickOutside={false}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          width="480px"
          height={!isMobile && '680px'}
          headerConfig={{ title: 'Đẩy tin tự động', hasClose: true }}
          footer={renderFooter()}
          body={
            <PushAuto
              option={option}
              onMinus={onMinus}
              onPlus={onPlus}
              countDays={countDays}
              quantity={quantity}
              setQuantity={setQuantity}
              upQuantity={upQuantity}
              totalPush={totalPush}
              totalAmount={totalAmount}
              discountPrice={discountPrice}
              discountPercent={discountPercent}
              setOpenPushHistoryExpected={setOpenPushHistoryExpected}
              setOpenPriceTable={setOpenPriceTable}
              getUpOption={getUpOption}
              upTimes={upTimes}
              getNextDate={getNextDate}
            />
          }
        />

        {isNotEnoughMoney && (
          <Popup
            open={isNotEnoughMoney}
            closeWhenClickOutside={false}
            isSubModal={true}
            type={PopupType.center}
            width="344px"
            height="217px"
            body={
              <NotEnoughMoney
                onClose={() => setIsNotEnoughMoney(false)}
                handleOtherPayment={handleOtherPayment}
              />
            }
          />
        )}

        {openPushHistoryExpected && (
          <PushHistoryExpected
            open={openPushHistoryExpected}
            setOpen={setOpenPushHistoryExpected}
            upTimes={upTimes}
            getRandomInt={getRandomInt}
            getUpOption={getUpOption}
            getNextDate={getNextDate}
          />
        )}

        {openPriceTable && (
          <Popup
            open={openPriceTable}
            closeWhenClickOutside={false}
            onClose={() => setOpenPriceTable(false)}
            isSubModal={true}
            type={isMobile ? PopupType.mobileFull : PopupType.center}
            width="480px"
            height={!isMobile && '680px'}
            headerConfig={{ title: 'Giảm giá đẩy tin', hasClose: true }}
            body={
              <PriceTableWrapper>
                <span className="title_price_table">
                  Mua càng nhiều giảm càng lớn
                </span>
                <Table
                  columns={columnsPriceTable}
                  rows={option.service_prices}
                />
              </PriceTableWrapper>
            }
          />
        )}
      </>
    );
  }
};

const NotEnoughMoneyWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 16px;
  align-items: center;
  justify-content: center;

  .title-not-enough {
    font-family: Arial;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  .content-not-enough {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    text-align: center;
  }
`;

const CloseButton = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
`;

const NotEnoughMoney = ({ onClose, handleOtherPayment }) => {
  return (
    <NotEnoughMoneyWrapper>
      <CloseButton onClick={onClose}>
        <img src="/icons/x-button.svg" alt="close" width={24} height={24} />
      </CloseButton>

      <span className="title-not-enough">Tài khoản không đủ để thanh toán</span>
      <span className="content-not-enough">
        Bạn cần nạp tiền để tiếp tục thanh toán mua lượt đẩy tin
      </span>
      <Button variant={ButtonVariant.solidBlue} onClick={handleOtherPayment}>
        Thanh toán phương thức khác
      </Button>
    </NotEnoughMoneyWrapper>
  );
};

const PushAutoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  .tooltip {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  .discount_title {
    color: #078959;
  }

  .image_push_auto {
    margin: 0 auto;
    max-width: calc(480px - 32px);

    ${device.down.md`
      max-width: calc(100vw - 32px);
    `}
  }
`;

const TurnPushWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TurnPushWrapperRow = styled(TurnPushWrapper)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const TurnPush = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
`;

const TurnPushItem = styled.div`
  width: 100%;
  height: 50px;
  text-align: center;
  padding-top: 16px;
  border-radius: 4px;
  border: 1px solid #b1b3b5;
  background-color: #ffffff;
  cursor: pointer;

  &.active {
    background-color: #dcf4fd;
    border: 1px solid #084ab9;
    color: #084ab9;
  }
`;

const CalculateDayWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;

  img {
    cursor: pointer;
  }
`;

const NumberWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 32px;
  border: 1px solid #dadcdf;
  border-radius: 4px;

  font-family: Arial;
  font-size: 15px;
  line-height: 23px;
`;

const ShowPushClassified = styled.div`
  display: flex;
  gap: 4px;
  cursor: pointer;

  .show-title {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #b1b3b5;
    border-bottom: 1px solid #b1b3b5;
  }

  .active {
    color: #000000;
    border-bottom: 1px solid;
  }
`;

const AmountWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const AmountItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background-color: #edf8fc;
  border-radius: 16px;
  padding: 12px;
  width: 100%;
`;

const AMountItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  .amount {
    font-family: Arial;
    font-size: 13px;
    line-height: 20px;
    color: #64646d;
  }

  .amount-total-title,
  .amount-total {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    font-weight: 700;
  }

  .discount {
    text-decoration: line-through;
  }
`;

const TotalUpWrapper = styled.div`
  font-family: Arial;
  font-size: 14px;
  line-height: 21px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Notify = styled.div`
  font-family: Arial;
  font-size: 12px;
  font-style: italic;
  line-height: 18px;
  color: #808089;
`;

const Discount = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const TooltipWrapper = styled.div`
  position: relative;
  width: 28px;
  height: 28px;
`;

const Tooltip = styled.div`
  background: #454749;
  padding: 6px;
  border-radius: 2px;
  position: absolute;
  bottom: 43px;
  right: -4px;
  width: 177px;
  white-space: break-spaces;
  text-align: center;

  span {
    font-family: Arial;
    font-size: 12px;
    line-height: 13.8px;
    color: #ffffff;
  }

  &::before {
    content: ' ';
    right: 10px;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
    top: 100%;
    border-top-color: var(--cement-darker);
  }
`;

const TitlePushWrapper = styled.div`
  background-color: #f4f3f6;
  width: 100%;
  padding: 12px;
  border-radius: 16px;

  ul {
    padding: 0 0 0 20px;
  }

  .underline {
    cursor: pointer;
    text-decoration: underline;
  }
`;

const DiscountPercentWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  .percent {
    background-color: #bf1d28;
    border-radius: 8px;
    width: fit-content;
    height: 15px;
    padding: 0.5px 4px;

    font-size: 10px;
    font-weight: 700;
    line-height: 15px;
    color: #ffffff;
  }
`;

const TitlePush = styled.div`
  font-family: Arial;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
`;

const PushClassifiedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 12px;

  li {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    text-align: left;
    color: #64646d;
  }
`;

const PushInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const PushAuto = ({
  option,
  onMinus,
  onPlus,
  countDays,
  quantity,
  setQuantity,
  upQuantity,
  totalPush,
  totalAmount,
  discountPrice,
  discountPercent,
  setOpenPushHistoryExpected,
  setOpenPriceTable,
  getUpOption,
  upTimes,
  getNextDate
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (showTooltip) {
        setShowTooltip(false);
      }
    }, 5000);
    return () => clearTimeout(timeout);
  }, [showTooltip]);

  const onSelected = item => {
    setQuantity(item);

    if (quantity === item) {
      setQuantity(0);
    }
  };

  const onShowTooltip = () => {
    setShowTooltip(true);
  };

  const handleOpenPushHistoryExpected = () => {
    if (quantity > 0 && countDays > 0) {
      setOpenPushHistoryExpected(true);
    }
  };

  const handleOpenPriceTable = () => {
    setOpenPriceTable(true);
  };

  return (
    <PushAutoWrapper>
      <img
        src="/images/push-classified/up-auto.gif"
        alt=""
        className="image_push_auto"
      />

      <TitlePushWrapper>
        <ul>
          <li>
            <span className="tooltip">
              Tự động đẩy tin lên vị trí đầu tiên vào 1 tới 3 khung giờ có lượt
              truy cập cao nhất trang trong ngày.
            </span>
          </li>
          <li>
            <span className="tooltip discount_title">
              Mừng ra mắt,{' '}
              <b>
                giảm giá lên tới 80%.{' '}
                <span className="underline" onClick={handleOpenPriceTable}>
                  Xem bảng giá
                </span>
              </b>
            </span>
          </li>
        </ul>
      </TitlePushWrapper>

      <LineGrey height="1px" />

      <TurnPushWrapper>
        <TitlePush>Thông tin dịch vụ:</TitlePush>
        <span className="tooltip">Số lượt đẩy trong 1 ngày?</span>
        <TurnPush>
          {option &&
            option.up_counts &&
            option.up_counts.map(item => (
              <TurnPushItem
                key={item}
                onClick={() => onSelected(item)}
                className={quantity === item && 'active'}
              >
                {item} lượt
              </TurnPushItem>
            ))}
        </TurnPush>
      </TurnPushWrapper>

      <TurnPushWrapperRow>
        <span className="tooltip">Số ngày đẩy tin?</span>
        <CalculateDayWrapper>
          {countDays <= 1 ? (
            <img
              src="/icons/minus-disabled.png"
              alt=""
              width={28}
              height={28}
            />
          ) : (
            <img
              src="/icons/minus.png"
              alt=""
              onClick={onMinus}
              width={28}
              height={28}
            />
          )}

          <NumberWrapper>{countDays}</NumberWrapper>

          {countDays === option.max_up_days ? (
            <TooltipWrapper onClick={onShowTooltip}>
              <img
                src="/icons/plus-disable.png"
                alt=""
                width={28}
                height={28}
              />
              {showTooltip && (
                <Tooltip>
                  <span>
                    Số ngày đẩy tin không được vượt quá số ngày hiển thị
                  </span>
                </Tooltip>
              )}
            </TooltipWrapper>
          ) : (
            <img
              src="/icons/plus.png"
              alt=""
              onClick={onPlus}
              width={28}
              height={28}
            />
          )}
        </CalculateDayWrapper>
      </TurnPushWrapperRow>

      <PushInfoWrapper>
        <TurnPushWrapperRow>
          <div>
            {upQuantity > 0 && (
              <TotalUpWrapper>
                <span>
                  Tổng số lượt đẩy: <b>{upQuantity} lượt</b>
                </span>
              </TotalUpWrapper>
            )}
          </div>

          <ShowPushClassified onClick={handleOpenPushHistoryExpected}>
            <span
              className={`show-title ${
                countDays > 0 && quantity > 0 && 'active'
              }`}
            >
              Xem lịch đẩy tin của bạn
            </span>
          </ShowPushClassified>
        </TurnPushWrapperRow>

        <PushClassifiedWrapper>
          {upTimes.length > 0 && (
            <>
              {upTimes.length > 1 ? (
                <>
                  <li>
                    Lần đẩy tin đầu tiên vào{' '}
                    {`${getUpOption(upTimes[0][0])?.start}h - ${
                      getUpOption(upTimes[0][0])?.end
                    }h`}{' '}
                    ngày {formatDate(getNextDate(0), 'dd/MM/yyyy')}
                  </li>

                  <li>
                    Lần đẩy tin cuối cùng vào{' '}
                    {`${
                      getUpOption(
                        upTimes[upTimes.length - 1][
                          upTimes[upTimes.length - 1].length - 1
                        ]
                      )?.start
                    }h - ${
                      getUpOption(
                        upTimes[upTimes.length - 1][
                          upTimes[upTimes.length - 1].length - 1
                        ]
                      )?.end
                    }h`}{' '}
                    ngày{' '}
                    {formatDate(getNextDate(upTimes.length - 1), 'dd/MM/yyyy')}
                  </li>
                </>
              ) : (
                <li>
                  Lần đẩy tin tiếp theo vào{' '}
                  {`${getUpOption(upTimes[0][0])?.start}h - ${
                    getUpOption(upTimes[0][0])?.end
                  }h`}{' '}
                  ngày {formatDate(getNextDate(0), 'dd/MM/yyyy')}
                </li>
              )}
            </>
          )}
        </PushClassifiedWrapper>

        {upQuantity < totalPush && (
          <Notify>
            *Số lượt đẩy tin tự động giảm do thời điểm mua dịch vụ nằm sau các
            khung giờ đẩy mặc định của hệ thống.
          </Notify>
        )}
      </PushInfoWrapper>

      <LineGrey height="1px" />

      <AmountWrapper>
        <TitlePush>Chi tiết thanh toán:</TitlePush>
        <AmountItemWrapper>
          <AMountItem>
            <span className="amount">Tổng số lượt đẩy</span>
            <span className="amount">{upQuantity} lượt</span>
          </AMountItem>

          <AMountItem>
            <span className="amount">Đơn giá</span>
            <Discount>
              <span className="amount">
                {toCommas(option.service_prices[0].amount)} đ
              </span>
            </Discount>
          </AMountItem>

          <AMountItem>
            <DiscountPercentWrapper>
              <span className="amount">Khuyến mãi hiện tại</span>
              {discountPercent > 0 && (
                <span className="percent">-{discountPercent}%</span>
              )}
            </DiscountPercentWrapper>

            <span className="amount">
              {discountPrice > 0
                ? `-${toCommas(discountPrice)}`
                : discountPrice}{' '}
              đ
            </span>
          </AMountItem>

          <AMountItem>
            <span className="amount-total-title">Thành tiền</span>
            <span className="amount-total">{toCommas(totalAmount)} đ</span>
          </AMountItem>
        </AmountItemWrapper>
      </AmountWrapper>
    </PushAutoWrapper>
  );
};

const BodyHistoryExpectedContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 32px;

  ${device.down.md`
    padding: 16px 16px;
  `}
`;

const BodyHistoryExpectedContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 12px;
`;

const PushHistoryExpected = ({
  open,
  setOpen,
  upTimes,
  getUpOption,
  getNextDate
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <Popup
      open={open}
      onClose={() => setOpen(false)}
      closeWhenClickOutside={false}
      isSubModal={true}
      scrollBody={true}
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      height={!isMobile && '540px'}
      width="480px"
      headerConfig={{
        title: 'Lịch đẩy tin',
        hasClose: true
      }}
      body={
        <BodyHistoryExpectedContentWrapper>
          <BodyHistoryContent>
            <span>
              Đây là lịch đẩy tin dự tính, lịch đẩy chính xác sẽ được cập nhật
              khi bạn mua dịch vụ
            </span>
          </BodyHistoryContent>
          <BodyHistoryExpectedContent>
            <BodyHistoryContent isPadding={true}>
              <span>Thời gian</span>
              <span>Ngày</span>
            </BodyHistoryContent>

            {upTimes.map((upTime, index) => (
              <Fragment key={index}>
                {upTime.map(item => (
                  <Fragment key={item}>
                    {upTime.length > 0 && (
                      <>
                        <LineGrey height="1px" />
                        <BodyHistoryContent isPadding={true}>
                          <span>{`${getUpOption(item).start}h - ${
                            getUpOption(item).end
                          }h`}</span>
                          <span>
                            {formatDate(getNextDate(index), 'dd/MM/yyyy')}
                          </span>
                        </BodyHistoryContent>
                      </>
                    )}
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </BodyHistoryExpectedContent>
        </BodyHistoryExpectedContentWrapper>
      }
    />
  );
};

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

  ::after {
    position: absolute;
    inset: 0;
    content: '';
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

      <ClassifiedPerformanceDetail onClick={handleClick}>
        <span>Xem thống kê chi tiết</span>
        <span className="img"></span>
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
  `}
`;

const ServiceHistoryHeader = styled.div`
  display: flex;
  gap: 16px;
  padding: 12px 16px;
  background-color: #f4f3f6;
  border-radius: 8px;

  .title_header {
    font-family: Arial;
    font-size: 14px;
    font-weight: 700;
    color: #717171;
    width: 90px;
  }

  .custom_width {
    width: 132px;
  }
`;

const ServiceHistoryContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ServiceHistoryContent = styled.div`
  display: flex;
  gap: 16px;
  padding: 0 16px;

  font-family: Arial;
  font-size: 14px;
  line-height: 21px;

  .content {
    width: 90px;
  }

  .custom_width {
    width: 132px;
  }
`;

const ServiceHistoryMobileWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ServiceHistoryContentMobileWrapper = styled(ServiceHistoryMobileWrapper)`
  gap: 8px;
  margin: 0 auto;
`;

const ServiceHistoryContentMobile = styled.div`
  display: flex;
  gap: 8px;

  font-family: Arial;
  font-size: 14px;
  line-height: 21px;

  .title_content_mobile {
    min-width: 120px;
    color: #808089;
  }

  .content_mobile {
    width: fit-content;
    color: #000000;
  }
`;

export const PopupServiceHistory = ({ open, setOpen, classified }) => {
  const RV = [1, 2, 4, 128];
  const urgent = 8;

  const [data, setData] = useState([]);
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
  };

  return (
    <PopupWrapper>
      <Popup
        open={open}
        onClose={() => setOpen(false)}
        type={PopupType.center}
        scrollBody={true}
        width="556px"
        height={isMobile ? '331px' : '560px'}
        headerConfig={{ title: 'Lịch sử dịch vụ', hasClose: true }}
        body={
          <ServiceHistoryWrapper>
            {isMobile ? (
              <>
                {data && (
                  <ServiceHistoryMobileWrapper>
                    {data.map((item, index) => (
                      <ServiceHistoryContentWrapper key={item.id}>
                        <ServiceHistoryContentMobileWrapper>
                          <ServiceHistoryContentMobile>
                            <span className="title_content_mobile">
                              Mã hóa đơn
                            </span>
                            <span className="content_mobile">
                              {item.invoice_code}
                            </span>
                          </ServiceHistoryContentMobile>
                          <ServiceHistoryContentMobile>
                            <span className="title_content_mobile">
                              Loại dịch vụ
                            </span>
                            <span className="content_mobile">
                              {RV.includes(Number(item.service_id))
                                ? 'Tin thường'
                                : item.service_id == urgent
                                ? 'Tuyển gấp'
                                : item.service_name}
                            </span>
                          </ServiceHistoryContentMobile>
                          <ServiceHistoryContentMobile>
                            <span className="title_content_mobile">
                              Ngày bắt đầu
                            </span>
                            <span className="content_mobile">
                              {item.start_date_display}
                            </span>
                          </ServiceHistoryContentMobile>
                          <ServiceHistoryContentMobile>
                            <span className="title_content_mobile">
                              Ngày kết thúc
                            </span>
                            <span className="content_mobile">
                              {item.end_date_display}
                            </span>
                          </ServiceHistoryContentMobile>
                        </ServiceHistoryContentMobileWrapper>

                        {index !== data.length - 1 && <LineGrey height="1px" />}
                      </ServiceHistoryContentWrapper>
                    ))}
                  </ServiceHistoryMobileWrapper>
                )}
              </>
            ) : (
              <>
                <ServiceHistoryHeader>
                  <span className="title_header">Mã hóa đơn</span>
                  <span className="title_header">Loại dịch vụ</span>
                  <span className="title_header custom_width">
                    Ngày bắt đầu
                  </span>
                  <span className="title_header custom_width">
                    Ngày kết thúc
                  </span>
                </ServiceHistoryHeader>
                {data &&
                  data.map((item, index) => (
                    <ServiceHistoryContentWrapper key={item.id}>
                      <ServiceHistoryContent>
                        <span className="content">{item.invoice_code}</span>
                        <span className="content">
                          {RV.includes(Number(item.service_id))
                            ? 'Tin thường'
                            : item.service_id == urgent
                            ? 'Tuyển gấp'
                            : item.service_name}
                        </span>
                        <span className="content custom_width">
                          {item.start_date_display}
                        </span>
                        <span className="content custom_width">
                          {item.end_date_display}
                        </span>
                      </ServiceHistoryContent>

                      {index !== data.length - 1 && <LineGrey height="1px" />}
                    </ServiceHistoryContentWrapper>
                  ))}
              </>
            )}
          </ServiceHistoryWrapper>
        }
      />
    </PopupWrapper>
  );
};
