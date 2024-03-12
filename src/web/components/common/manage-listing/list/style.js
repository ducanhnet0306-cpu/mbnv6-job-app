import { Resources } from '@/resources';
import {
  bodyOverflow,
  toCommas,
  toastUnimplementFeature
} from '@/utils/common';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Constant } from '@/resources';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import { manageServices } from '@/services/manage-services';
import { toast } from 'react-toastify';
import { device } from '@/styles/break-points';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { Button, ButtonVariant } from '../../form';
import { LineGrey } from '../../jobseeker/style';
import { userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const keyCode = {
  upFree: 'up_free_now',
  upBuy: 'up_buy',
  upHistory: 'up_history',
  upNow: 'up_now',
  hide: 'hide',
  show: 'show',
  edit: 'edit'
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

const ClassifiedTitle = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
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

export const InfoClassified = ({ item }) => {
  return (
    <InfoClassifiedDetail>
      <ClassifiedTitle>{item.title}</ClassifiedTitle>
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
  updateDataTracking
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [isOpenConfirmBox, setIsOpenConfirmBox] = useState(false);
  const [infoConfirmBox, setInfoConfirmBox] = useState(defaultConfirmBox);
  const [showPushClassified, setShowPushClassified] = useState(false);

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

        {showPushClassified && !isMobile && (
          <RenderExpand
            commands={item.childs}
            classified={classified}
            expand={showPushClassified}
            setExpand={setShowPushClassified}
            updateDataTracking={updateDataTracking}
            width="240px"
          />
        )}
      </ButtonWrapper>

      {isOpenConfirmBox && (
        <ConfirmBox
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          image={infoConfirmBox.image}
          title={infoConfirmBox.title}
          onConfirm={infoConfirmBox.onConfirm}
        />
      )}
    </>
  );
};

export const renderButtonsClassified = (
  item,
  fetchAfterAction,
  updateDataTracking
) => {
  if (item.commands) {
    const commands = item.commands.filter(i => i.inline);
    const buttons = commands.map(b => (
      <ButtonsClassified
        key={b.code}
        item={b}
        classified={item}
        fetchAfterAction={fetchAfterAction}
        updateDataTracking={updateDataTracking}
      />
    ));

    return buttons;
  }
};

const MenuItemWrapper = styled.div`
  position: absolute;
  right: 0;
  bottom: 48px;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  box-shadow: 0px 1px 8px 0px #00000014;
  background: #ffffff;
  width: ${props => props.width};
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
  setExpand,
  expand,
  classified,
  fetchAfterAction,
  updateDataTracking,
  width
}) => {
  const ref = useRef();

  const [isOpenConfirmBox, setIsOpenConfirmBox] = useState(false);
  const [infoConfirmBox, setInfoConfirmBox] = useState(defaultConfirmBox);
  const [dataDescribe, setDataDescribe] = useState({});
  const [activeDescribe, setActiveDescribe] = useState(false);
  const [isBuySucceed, setIsBuySucceed] = useState(false);
  const [activeHistory, setActiveHistory] = useState(false);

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
      case keyCode.upNow:
        pushClassified();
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
      }
    }
  };

  return (
    <MenuItemWrapper width={width} ref={ref}>
      {commands.map(b => (
        <>
          <MenuItemManageButton
            onClick={() => handleClickButton(b)}
            key={b.code}
          >
            <img src={`/icons/icon-${b.code}.svg`} alt={b.code} />
            <span className="title">{b.label}</span>
          </MenuItemManageButton>
        </>
      ))}

      {isOpenConfirmBox && (
        <ConfirmBox
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          image={infoConfirmBox.image}
          title={infoConfirmBox.title}
          onConfirm={infoConfirmBox.onConfirm}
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
          classified={classified}
        />
      )}

      {activeDescribe && (
        <PopupDescribe
          activeDescribe={activeDescribe}
          setActiveDescribe={setActiveDescribe}
          dataDescribe={dataDescribe}
          classified={classified}
          updateDataTracking={updateDataTracking}
          setIsBuySucceed={setIsBuySucceed}
        />
      )}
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

  animation: fadeIn 1s;

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    50% {
      opacity: 0.5;
    }
    100% {
      opacity: 1;
    }
  }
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

  animation: fadeIn 1s;

  @keyframes fadeIn {
    0% {
      height: 0px;
    }
    100% {
      height: auto;
    }
  }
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
  fetchAfterAction
}) => {
  const ref = useRef();

  const [isOpenConfirmBox, setIsOpenConfirmBox] = useState(false);
  const [infoConfirmBox, setInfoConfirmBox] = useState(defaultConfirmBox);

  useOnClickOutside(ref, () => {
    if (expand && !isOpenConfirmBox) {
      onCloseExpand();
    }
  });

  useEffect(() => {
    bodyOverflow(expand);
  }, [expand]);

  const handleClickButton = item => {
    if (item.code === 'edit') {
      window.open(`${Resources.mbnPages.addPost}#id=${classified.id}`);
    } else if (item.code === 'hide') {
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
    } else {
      toastUnimplementFeature();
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

      {isOpenConfirmBox && (
        <ConfirmBox
          isOpenConfirmBox={isOpenConfirmBox}
          setIsOpenConfirmBox={setIsOpenConfirmBox}
          image={infoConfirmBox.image}
          title={infoConfirmBox.title}
          onConfirm={infoConfirmBox.onConfirm}
        />
      )}
    </>
  );
};

const ButtonClassifiedExpand = ({ item, classified, fetchAfterAction }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [expand, setExpand] = useState(false);

  return (
    <>
      <ButtonExpand onClick={() => setExpand(true)}>
        <img src="/icons/3-dot.svg" alt="" />

        {expand && !isMobile && (
          <RenderExpand
            commands={item}
            setExpand={setExpand}
            expand={expand}
            classified={classified}
            fetchAfterAction={fetchAfterAction}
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
        />
      )}
    </>
  );
};

export const renderButtonsPopupClassified = (item, fetchAfterAction) => {
  if (item.commands) {
    const commands = item.commands.filter(i => i.popup);

    if (commands.length > 0) {
      return (
        <ButtonClassifiedExpand
          item={commands}
          classified={item}
          fetchAfterAction={fetchAfterAction}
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
  );
};

const BodyPushClassified = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  align-items: center;
  justify-content: center;

  .describe,
  .amount {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

const Amount = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #edf8fc;
  border-radius: 4px;
  padding: 8px;

  .amount {
    color: #084ab9;
    font-weight: 700;
  }
`;

const PopupDescribe = ({
  activeDescribe,
  setActiveDescribe,
  dataDescribe,
  classified,
  updateDataTracking,
  setIsBuySucceed
}) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const [notEnoughMoney, setNotEnoughMoney] = useState('');

  const pushNow = async () => {
    const day = new Date();
    let hour = day.getHours();
    let params = {
      up_days: 1,
      up_times: [hour + 1],
      service_id: dataDescribe.up_service_id,
      quantity: dataDescribe.quantity,
      classified_id: classified.id,
      service_date: day.toISOString().split('T')[0],
      description: classified.title
    };

    const resp = await manageServices.buyService(params);

    if (resp.success) {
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
    } else {
      if (resp.error.code == 'account_balance_is_not_enough') {
        setNotEnoughMoney(resp.error.message);
      }
    }
  };

  const renderFooter = () => (
    <>
      <Button variant={ButtonVariant.solidBlue} onClick={pushNow}>
        <span>Thanh toán</span>
      </Button>
    </>
  );

  return (
    <Popup
      open={activeDescribe}
      onClose={() => setActiveDescribe(false)}
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      height="540px"
      width="480px"
      headerConfig={{ hasClose: true }}
      footer={renderFooter()}
      body={
        <BodyPushClassified>
          <img src="" alt="" />
          <span className="describe">{dataDescribe.description}</span>
          <LineGrey height="1px" />
          <Amount>
            <span className="describe">Phí đẩy tin</span>
            <span className="amount">{toCommas(dataDescribe.amount)} đ</span>
          </Amount>
        </BodyPushClassified>
      }
    />
  );
};

const BodySucceedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px 24px 32px 24px;
`;

const BodySucceedHeaderWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const BodySucceedContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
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

const PopupSucceed = ({ open, setOpen, setActiveHistory }) => {
  const handleClick = () => {
    setOpen(false);
    setActiveHistory(true);
  };

  return (
    <Popup
      open={open}
      closeWhenClickOutside={false}
      type={PopupType.center}
      width="360px"
      height="313px"
      body={
        <BodySucceedWrapper>
          <BodySucceedHeaderWrapper>
            <img
              src="/icons/x-button.svg"
              alt=""
              onClick={() => setOpen(false)}
              width={20}
              height={20}
            />
          </BodySucceedHeaderWrapper>

          <BodySucceedContentWrapper>
            <BodySucceedContent>
              <img src="/images/payment-success.png" alt="" />
              <span className="title">Mua đẩy tin thành công</span>
            </BodySucceedContent>

            <Button
              variant={ButtonVariant.solidBlue}
              style={{ width: '240px' }}
              onClick={handleClick}
            >
              <span>Xem lịch đẩy tin</span>
            </Button>
          </BodySucceedContentWrapper>
        </BodySucceedWrapper>
      }
    />
  );
};

const BodyHistoryWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 16px;
  align-items: center;
`;

const BodyHistoryTabs = styled.div`
  display: flex;
  background-color: #ecedef;
  width: 416px;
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
  }

  .active {
    box-shadow: -1px -1px 1px 0px #00000014;
    background-color: #ffffff;
  }
`;

const PopupHistory = ({ open, setOpen, classified }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [activeTab, setActiveTab] = useState('tab1');

  const handleTabs = tab => {
    if (tab === 'tab1') {
      setActiveTab('tab1');
    } else if (tab === 'tab2') {
      setActiveTab('tab2');
    }
  };

  return (
    <Popup
      open={open}
      onClose={() => setOpen(false)}
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      width={isMobile ? '100vw' : '480px'}
      height="540px"
      headerConfig={{ title: 'Lịch đẩy tin', hasBack: true, hasClose: true }}
      body={
        <BodyHistoryWrapper>
          <BodyHistoryTabs>
            <span
              className={`header ${activeTab === 'tab1' && 'active'}`}
              onClick={() => handleTabs('tab1')}
            >
              Lịch chờ đẩy
            </span>
            <span
              className={`header ${activeTab === 'tab2' && 'active'}`}
              onClick={() => handleTabs('tab2')}
            >
              Lịch đã đẩy
            </span>
          </BodyHistoryTabs>
        </BodyHistoryWrapper>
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
  `}
`;

const ClassifiedPerformanceDetail = styled.div`
  position: relative;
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
    content: url('/icons/quick-view-black.svg');
    width: 16px;
    height: 16px;
  }

  ${device.up.lg`
    &:hover {
    span {
      color: #084ab9;
    }

    ::after {
      content: url('/icons/quick-view-blue.svg');
      width: 16px;
      height: 16px;
    }
  }
  `}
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
              `Trang ${data?.page}`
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
          <span className="content">
            {totalApplied?.apply_total ? totalApplied.apply_total : 0}
          </span>
        </ClassifiedPerformanceBox>
      </ClassifiedPerformanceBoxWrapper>

      <ClassifiedPerformanceDetail onClick={handleClick}>
        <span>Xem thống kê chi tiết</span>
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
    font-size: 16px;
    line-height: 24px;

    ${device.down.md`
      font-size: 14px;
      line-height: 21px;
    `}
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
