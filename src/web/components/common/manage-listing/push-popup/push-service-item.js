import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import styled, { css } from 'styled-components';
import { RenderExpand, ToolTipContent } from './style';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const PushServiceItemWrapper = styled(FlexColumn)`
  padding: 16px;
  border-radius: 8px;
  background: #fff;
  box-shadow:
    0 0 2px 0 rgba(0, 83, 125, 0.08),
    0 1px 4px 0 rgba(0, 83, 125, 0.14);
  cursor: pointer;
  user-select: none;
  position: relative;

  ${props =>
    props.isGolden &&
    css`
      margin-bottom: 4px;
      margin-top: 28px;
      box-shadow: none;
      padding: 4px;
      ${device.down.lg`
         margin-top: 36px;
         margin-bottom: 20px;
      `}
    `}

  ${device.down.lg`
    padding-bottom: 12px;
  `}
`;

const PushServiceInfoWrapper = styled(FlexRow)`
  gap: 8px;
  justify-content: space-between;
  align-items: flex-start;

  ${props =>
    props.isGolden &&
    css`
      width: 100%;
      border-radius: 5px;
      z-index: 100;
      top: 1px;
      background-color: #fff;
      padding: 12px;
    `}

  ${device.down.lg`
    flex-direction: column;
    gap: 4px;
  `}
`;

const PushServiceInfo = styled(FlexRow)`
  gap: 8px;
  align-items: center;

  .checkbox {
    cursor: pointer;
  }
`;

const ErrorMessage = styled.div`
  color: #bf1d28;
  font-size: 12px;
  line-height: 18px;
  margin-top: 4px;

  > a {
    color: #0671ca;
    font-size: 12px;
    line-height: 18px;
    text-decoration-line: underline;
    text-decoration-style: solid;
    text-decoration-skip-ink: auto;
    text-decoration-thickness: auto;
    text-underline-offset: auto;
  }
`;

const InfoWrapper = styled(FlexColumn)`
  gap: 4px;

  .name-wrapper {
    display: flex;
    gap: 4px;
    align-items: center;

    .name {
      font-size: 14px;
      font-weight: 600;
      line-height: 21px;
    }

    .badge-wrapper {
      display: flex;
      gap: 2px;
      border-radius: 4px;
      background: linear-gradient(95deg, #00ab56 0%, #33da87 100%);
      align-items: center;
      padding: 0 8px;
      height: 21px;

      .badge-name {
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        line-height: 18px;
        margin-top: 2px;

        ${device.down.lg`
          margin-top: 0;
        `}
      }
    }
  }

  .des {
    color: #808089;
    font-size: 13px;
    line-height: 18px;
    width: 236px;
  }
`;

const DescriptionMobile = styled.p`
  color: #808089;
  font-size: 12px;
  line-height: 18px;
  margin-left: 34px;
`;

const PushServicePrice = styled.p`
  display: flex;
  flex-direction: column;
  gap: 4px;
  .price {
    font-size: 14px;
    line-height: 21px;
    text-align: end;
    color: #000;
  }

  .sub-price {
    font-size: 13px;
    line-height: 20px;
    white-space: nowrap;
    color: #000;
  }

  ${props =>
    props.isActive &&
    `
      .price {
        font-weight: 600;
      }
    `}

  ${device.down.md`
    margin-left: 34px;
    flex-direction: row;
    align-items: center;
    .price {
      text-align: unset;
    }
    .sub-price {
      font-size: 12px;
      line-height: 18px;
    }
  `}
`;

const iconBadgeGolden = `/images/push-service/now-badge-golden.png`;
const GoldenBadge = styled.div`
  position: absolute;
  background: linear-gradient(
    to bottom,
    #ffb56c 0%,
    rgba(255, 181, 108, 0.4) 100%
  );
  width: 100%;
  height: 100%;
  z-index: 0;
  border-radius: 0 8px 8px 8px;
  box-shadow: 0px 1px 4px 0px hsla(200, 100%, 25%, 0.12);
  top: 0;
  left: 0;

  ${device.down.lg`
    height: 110%;
  `}

  .hot {
    display: flex;
    height: 28px;
    justify-content: center;
    align-items: center;
    background-color: #ffb56c;
    position: relative;
    top: -27px;
    justify-content: center;
    gap: 4px;
    width: 111px;
    padding-left: 4px;
    border-radius: 8px 0 0 0;
    &::after {
      content: ' ';
      background: url('${iconBadgeGolden}') no-repeat center center;
      width: 21px;
      height: 28px;
      position: absolute;
      right: -20px;
    }
    .badge-golden {
      position: absolute;
      right: -21px;
    }
    .label {
      font-size: 14px;
      font-weight: 700;
      line-height: 18px;
    }
    .icon-hot {
      width: 20px;
      height: 20px;
    }
  }
  .right-content {
    position: absolute;
    top: -22px;
    right: 0px;
    color: #64646d;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    width: 100%;
    display: flex;
    justify-content: flex-end;
    background-color: #ffe2c6;
    height: 22px;
    z-index: -1;
    align-items: center;
    width: calc(100% - 111px);
    justify-content: space-between;
    padding: 3px 16px 3px 22px;
    border-radius: 0 8px 0 0;
    &::after {
      content: ' ';
      width: 10px;
      height: 10px;
      clip-path: polygon(100% 0, 0 0, 100% 100%);
      background-color: #ffe2c6;
      position: absolute;
      right: 0px;
      bottom: -5px;
    }

    ${device.down.lg`
        justify-content: flex-end;
        > span:first-child {
         display: none;
       }
     `}
    .badge-time {
      border-radius: 8px;
      background: #454749;
      color: var(--state-white);
      font-size: 10px;
      font-weight: 700;
      line-height: 18px;
      height: 16px;
      padding: 0 8px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .hot-content {
    position: absolute;
    bottom: 0px;
    padding: 2px 12px;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #64646d;
    ${device.up.lg`
      display: none;
     `};
  }
`;

const ToolTip = styled.div`
  font-size: ${props => props.size || '11px'};
  font-weight: 400;
  line-height: ${props => props.lineHeight || '17px'};
  color: ${props => props.color || '#000'};
  &.italic {
    font-style: italic;
    color: #64646d;
  }
`;

const PUSH_TIME = 'UPJOB_OPTIONS';
const PUSH_GOLDEN_HOUR = 'UPJOB_GOLDEN';
const PUSH_NOW = 'UPJOB_NOW';

export const PushServiceItem = ({
  item,
  data,
  schedules,
  onSelectService,
  getActiveCheckbox,
  classified,
  quantity,
  onChangeQuantity,
  upTimes,
  setUpTimes,
  dataCalcService,
  showTooltipError,
  setShowTooltipError,
  showTooltipErrorTimer,
  setShowTooltipErrorTimer,
  selectedService,
  setWarningJobType
}) => {
  const [showMore, setShowMore] = useState(false);
  const [newSelectedService, setNewSelectedService] = useState({});

  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    if (showTooltipError) {
      const dataFromLocal = JSON.parse(localStorage.getItem('push-service'));
      if (dataFromLocal) {
        setNewSelectedService(dataFromLocal?.selected_service || {});
      } else {
        setNewSelectedService(selectedService);
      }
    }
  }, [showTooltipError]);

  const handleBuyService = e => {
    e.preventDefault();
    e.stopPropagation();

    if (classified?.is_cate_delete) {
      if (setWarningJobType) {
        setWarningJobType(true);
      }
      return;
    }

    if (classified?.source_id === Constant.sourceId.mbn) {
      redirectToMBN(
        Resources.mbnPages.buyServiceJob(classified?.id),
        true,
        true
      );
    } else {
      router.push({
        pathname: Resources.pages.buyService,
        hash: queryString.stringify({
          id: classified?.id
        })
      });
    }
  };

  const isExpand =
    (item?.service_code == PUSH_TIME ||
      item?.service_code == PUSH_GOLDEN_HOUR) &&
    getActiveCheckbox(item, false);

  const goldenHour = () => {
    const day = new Date();
    let hour = day.getHours() + 1;

    return schedules.find(s => s.id == hour)?.value;
  };

  const onClickService = service => {
    onSelectService(service);
    if (selectedService.service_code !== service.service_code) {
      setShowMore(false);
    }
  };

  return (
    <PushServiceItemWrapper
      key={item.service_code}
      onClick={() => onClickService(item)}
      isGolden={item?.is_golden}
    >
      {showTooltipError &&
        item?.service_code === newSelectedService?.service_code && (
          <ToolTipContent
            hasLock={false}
            content={
              <ToolTip color="#FFF" size="14px" lineHeight="20px">
                Dịch vụ có sự thay đổi, vui lòng kiểm tra lại
              </ToolTip>
            }
            onClose={() => setShowTooltipError(false)}
            style={
              item?.is_golden
                ? { top: '-68px', right: '0', width: 'auto' }
                : { top: '-48px', right: '0', width: 'auto' }
            }
          />
        )}

      {item?.is_golden && (
        <GoldenBadge>
          <div className="hot">
            <img className="icon-hot" src={`/icons/20/clock-fire.svg`} alt="" />
            <span className="label">Giờ vàng</span>
          </div>
          <div className="right-content">
            <span>Khung giờ nhiều người xem nhất. Cạnh tranh cao</span>
            <span className="badge-time">{goldenHour()}</span>
          </div>

          <div className="hot-content">
            Khung giờ nhiều người xem nhất. Cạnh tranh cao
          </div>
        </GoldenBadge>
      )}
      <PushServiceInfoWrapper isGolden={item?.is_golden}>
        <PushServiceInfo>
          <Image
            src={getActiveCheckbox(item, true)}
            width={24}
            height={24}
            alt=""
            className="checkbox"
          />
          <Image
            src={`/images/push-service/${item?.service_code}.png`}
            width={isMobile ? 24 : 50}
            height={isMobile ? 24 : 50}
            alt=""
            priority
          />

          <InfoWrapper>
            <span className="name-wrapper">
              <p className="name">{item?.name_display}</p>
              {item?.service_code == PUSH_GOLDEN_HOUR && (
                <p className="badge-wrapper">
                  <img
                    src="/icons/16/setting.svg"
                    width={16}
                    height={16}
                    alt=""
                  />
                  <p className="badge-name">Đề xuất</p>
                </p>
              )}
            </span>
            <span className="des pc-only">{item?.description}</span>
          </InfoWrapper>
        </PushServiceInfo>
        <DescriptionMobile className="mobile-only">
          {item?.description}
        </DescriptionMobile>
        <PushServicePrice isActive={getActiveCheckbox(item, false)}>
          <p className="price">{item?.amounts_display[0]}</p>
          {item.service_code == PUSH_TIME && (
            <p className="sub-price">{item?.amounts_display[1]}</p>
          )}
        </PushServicePrice>
      </PushServiceInfoWrapper>

      {item?.error_message && (
        <ErrorMessage>
          {item?.error_message}{' '}
          <a
            href={`${Resources.pages.buyService}#id=${classified.id}`}
            onClick={handleBuyService}
          >
            Gia hạn ngay
          </a>
        </ErrorMessage>
      )}

      <RenderExpand
        expand={isExpand}
        item={item}
        schedules={schedules}
        quantity={quantity}
        onChangeQuantity={onChangeQuantity}
        dataCalcService={dataCalcService}
        upTimes={upTimes}
        setUpTimes={setUpTimes}
        showMore={showMore}
        setShowMore={setShowMore}
        data={data}
        showTooltipErrorTimer={showTooltipErrorTimer}
        setShowTooltipErrorTimer={setShowTooltipErrorTimer}
        selectedService={selectedService}
      />
    </PushServiceItemWrapper>
  );
};
