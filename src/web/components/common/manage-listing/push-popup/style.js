import { Constant } from '@/resources';
import { couponServices } from '@/services';
import { device } from '@/styles/break-points';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import css from 'styled-jsx/css';
import { ModalLoader } from '../../loader';
import { useAppContext } from '@/context';
import { numberWithDots } from '@/utils/common';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const ExpandArea = styled(FlexColumn)`
  max-height: ${({ expand }) => (expand ? '600px' : '0')};
  opacity: ${({ expand }) => (expand ? 1 : 0)};
  transform: ${({ expand }) => (expand ? 'translateY(0)' : 'translateY(-8px)')};
  overflow: ${props => (props.isOverflow ? 'hidden' : 'unset')};
  transition:
    max-height 0.15s ease,
    opacity 0.2s ease,
    transform 0.2s ease;
  gap: 16px;
  margin-top: ${({ expand }) => (expand ? '16px' : 0)};
`;

const SelectPushDays = styled(FlexRow)`
  gap: 16px;
  align-items: center;

  > span {
    color: #000;
    font-size: 13px;
    line-height: 20px;
  }
`;

const SchedulesWrapper = styled(FlexColumn)`
  gap: 12px;
  position: relative;
`;

const SchedulesItemWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(111px, auto));
  gap: 10px;
  max-height: ${({ expand }) => (expand ? '450px' : '90px')};
  transform: ${({ expand }) => (expand ? 'translateY(0)' : 'translateY(-5px)')};
  transition:
    max-height 0.15s ease,
    transform 0.2s ease;
  overflow: hidden;

  ${device.down.md`
    grid-template-columns: repeat(3, minmax(90px, auto));
  `}
`;

const SchedulesItem = styled(FlexRow)`
  gap: 2px;
  align-items: center;
  border-radius: 8px;
  border: 1px solid #ecedef;
  background: #fff;
  justify-content: center;
  height: 40px;
  position: relative;

  ${device.up.lg`
    &:hover {
      border: 1px solid #084ab9;
      background: #ecf6fe;
    }
  `}

  ${props =>
    props.isActive &&
    css`
      border: 1px solid #084ab9;
      background: #ecf6fe;
    `}
`;

const SchedulesName = styled.p`
  font-size: 13px;
  line-height: 20px;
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

const LoadMoreButton = styled(FlexRow)`
  width: 100%;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid #084ab9;
  padding: 5.5px 0;
  cursor: pointer;
  background-color: #fff;
  user-select: none;

  > span {
    color: #084ab9;
    font-size: 14px;
    font-weight: 600;
    line-height: 21px;
  }

  > img {
    transition: all 0.25s ease-in-out;
  }

  ${props =>
    props.expand &&
    css`
      > img {
        transform: rotate(-180deg);
      }
    `}
`;

const InfoPushService = styled(FlexColumn)`
  border-radius: 4px;
  background: #ecf6fe;
  padding: 12px;
  gap: 4px;
  position: relative;
`;

const InfoTitle = styled(FlexRow)`
  gap: 16px;
  align-items: center;
  justify-content: space-between;

  .title {
    color: #000;
    font-size: 12px;
    font-weight: 600;
    line-height: 18px;
  }
  .quantity {
    color: #084ab9;
    font-size: 12px;
    font-weight: 600;
    line-height: 18px;
  }
`;

const InfoDes = styled.div`
  p {
    font-size: 11px;
    line-height: 17px;
    margin-left: 8px;

    strong {
      font-weight: 600 !important;
    }
  }
`;

const CountDays = styled(FlexRow)`
  gap: 8px;
  align-items: center;

  .days {
    color: #000;
    font-size: 14px;
    line-height: 21px;
    border-radius: 4px;
    border: 1px solid #ecedef;
    width: 40px;
    height: 24px;
    text-align: center;
  }
`;

const PUSH_TIME = 'UPJOB_OPTIONS';
const PUSH_NOW = 'UPJOB_NOW';

export const RenderExpand = ({
  expand,
  item,
  schedules,
  quantity,
  onChangeQuantity,
  dataCalcService,
  upTimes = [],
  setUpTimes,
  showMore,
  setShowMore,
  data,
  showTooltipErrorTimer,
  setShowTooltipErrorTimer,
  selectedService
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const tooltipRef = useRef();

  const [tooltipGolden, setTooltipGolden] = useState({
    value: false,
    id: isMobile ? 15 : 16
  });

  useOnClickOutside(tooltipRef, () => {
    if (tooltipGolden.value) {
      setTooltipGolden({ ...tooltipGolden, value: false });
      sessionStorage.setItem('is_show_tooltip_golden', true);
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setTooltipGolden({ ...tooltipGolden, value: false });
      sessionStorage.setItem('is_show_tooltip_golden', true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedService?.service_code == PUSH_TIME) {
      const isShowTooltipOnce = sessionStorage.getItem(
        'is_show_tooltip_golden'
      );
      if (!isShowTooltipOnce) {
        setTooltipGolden({ ...tooltipGolden, value: true });
      } else {
        setTooltipGolden({ ...tooltipGolden, value: false });
      }
    }
  }, [selectedService]);

  const priceGoldenPerHour = useMemo(
    () => data?.options?.[1]?.service_prices?.[0]?.amount || 0,
    [data]
  );

  const onChangeInput = (e, item) => {
    const inputValue = e.target.value;
    if (!isNaN(inputValue)) {
      if (inputValue > item?.max_up_days) {
        onChangeQuantity('input', item, item?.max_up_days);
      } else {
        onChangeQuantity('input', item, inputValue);
      }
    }
  };

  const onMinus = e => {
    e.preventDefault();
    e.stopPropagation();

    onChangeQuantity('minus', item, 0);
  };

  const onPlus = e => {
    e.preventDefault();
    e.stopPropagation();

    onChangeQuantity('plus', item, 0);
  };

  const onLoadMore = e => {
    e.preventDefault();
    e.stopPropagation();

    setShowMore(!showMore);
  };

  const onSetUpTimes = (e, uptime) => {
    e.preventDefault();
    e.stopPropagation();
    let newUpTimes = [...upTimes];

    if (newUpTimes.includes(uptime.id)) {
      newUpTimes = newUpTimes.filter(i => i !== uptime.id);
    } else {
      newUpTimes = [...newUpTimes, uptime.id];
    }

    setUpTimes(newUpTimes);
  };

  const getDisabledSelectMinus = () => {
    if (quantity <= 1) {
      return '/icons/24/minus-disabled.svg';
    } else {
      return '/icons/24/minus.svg';
    }
  };
  const getDisabledSelectPlus = () => {
    if (quantity >= item.max_up_days) {
      return '/icons/24/plus-disabled.svg';
    } else {
      return '/icons/24/plus.svg';
    }
  };

  return (
    <ExpandArea expand={expand} isOverflow={item?.service_code == PUSH_TIME}>
      <SelectPushDays>
        <span>Chọn số ngày đẩy tin:</span>
        <CountDays>
          <img
            src={getDisabledSelectMinus()}
            width={24}
            height={24}
            alt=""
            onClick={onMinus}
          />
          <input
            className="days"
            value={quantity}
            onClick={e => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onChange={e => onChangeInput(e, item)}
            onBlur={() => {
              if (!quantity) {
                onChangeQuantity('input', item, 1);
              }
            }}
            maxLength={3}
          />
          <img
            src={getDisabledSelectPlus()}
            width={24}
            height={24}
            alt=""
            onClick={onPlus}
          />
        </CountDays>
      </SelectPushDays>

      {item?.service_code == PUSH_TIME && (
        <SchedulesWrapper>
          <SchedulesItemWrapper expand={showMore}>
            {schedules.map(item => {
              const isActive = upTimes.includes(item.id);
              return (
                <SchedulesItem
                  onClick={e => onSetUpTimes(e, item)}
                  isActive={isActive}
                  key={item.id}
                >
                  <SchedulesName>{item?.value}</SchedulesName>
                  {item?.is_golden_hour && (
                    <img
                      src="/icons/20/clock-fire.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  )}
                </SchedulesItem>
              );
            })}
          </SchedulesItemWrapper>

          {tooltipGolden?.value &&
            !showTooltipErrorTimer &&
            selectedService?.service_code == PUSH_TIME && (
              <ToolTipContent
                content={
                  <>
                    <ToolTip size="12px" color="#FFF">
                      <b>Giờ vàng</b>: khung giờ có lượng truy cập và xem tin
                      cao nhất trong ngày
                    </ToolTip>
                    <span className="tooltip-price">
                      {numberWithDots(priceGoldenPerHour)}đ/ lượt
                    </span>
                  </>
                }
                onClose={e => {
                  e.stopPropagation();
                  e.preventDefault();
                  setTooltipGolden({
                    value: false,
                    id: 0
                  });
                  sessionStorage.setItem('is_show_tooltip_golden', true);
                }}
                tooltipRef={tooltipRef}
                style={
                  isMobile
                    ? { top: '92px', right: '8px', width: '269px' }
                    : { top: '92px', right: '128px', width: '269px' }
                }
              />
            )}

          <LoadMoreButton onClick={onLoadMore} expand={showMore}>
            <span>{showMore ? 'Thu gọn' : 'Xem thêm'}</span>
            <img
              src="/icons/24/arrow-down-more.svg"
              width={20}
              height={20}
              alt=""
            />
          </LoadMoreButton>
        </SchedulesWrapper>
      )}

      <InfoPushService>
        {showTooltipErrorTimer && selectedService?.service_code != PUSH_NOW && (
          <ToolTipContent
            hasLock={false}
            content={
              <ToolTip cription color="#FFF" size="14px" lineHeight="20px">
                Dịch vụ có sự thay đổi, vui lòng kiểm tra lại
              </ToolTip>
            }
            onClose={() => setShowTooltipErrorTimer(false)}
            style={{ top: '-48px', right: '0', width: 'auto' }}
          />
        )}
        <InfoTitle>
          <span className="title">Chi tiết:</span>
          {upTimes.length > 0 && (
            <span className="quantity">
              {dataCalcService?.quantity} lượt/ {quantity} ngày
            </span>
          )}
        </InfoTitle>

        <InfoDes>
          {upTimes.length > 0 ? (
            <p
              dangerouslySetInnerHTML={{ __html: dataCalcService?.message }}
            ></p>
          ) : (
            <p>• Chọn khung giờ để xem lịch đẩy</p>
          )}
        </InfoDes>
      </InfoPushService>
    </ExpandArea>
  );
};

const EmptyCoupon = styled.div`
  padding: 26px 18px;
  display: flex;
  justify-content: center;

  > .content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
    width: 312px;

    .image {
      position: relative;
      width: 207px;
      height: 207px;
    }

    > p {
      font-size: 14px;
      line-height: 21px;
      text-align: center;
      color: #000;
    }
  }
`;

const CouponWrapper = styled.div`
  display: flex;
  align-items: stretch;
  border: 1px solid #ff9f41;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 1px 4px 0 rgba(0, 83, 125, 0.12);
  cursor: pointer;
  user-select: none;

  ${props =>
    props.disabled &&
    css`
      box-shadow: 0 1px 4px 0 rgba(0, 83, 125, 0.12);
      border: none;
    `}
`;

const LeftTag = styled.div`
  background: ${props => (props.disabled ? '#D9D9D9' : '#ff9f41')};
  color: white;
  padding: 16px;
  width: 110px;
  min-width: 110px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  /* Hiệu ứng “răng cưa” bên phải */
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 6px;
    right: -10px;
    width: 14px;
    height: 100%;

    background: linear-gradient(
      to bottom,
      #fff 0px,
      #fff 10px,
      transparent 10px,
      transparent 20px
    );

    background-size: 5px 20px;
    background-repeat: repeat-y;
  }
`;

const CouponTitle = styled.p`
  color: #fff;
  font-size: 13px;
  line-height: 20px;
`;

const CouponCode = styled.p`
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
`;

const RightTag = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  width: 100%;
`;

const DiscountWrapper = styled(FlexRow)`
  gap: 16px;
  justify-content: space-between;
  align-items: flex-start;

  > img {
    opacity: ${props => (props.disabled ? '0.3' : '1')};
  }

  > p {
    color: ${props => (props.disabled ? '#C9C9C9' : '#232027')};
  }
`;

const Expired = styled.p`
  color: ${props => (props.disabled ? '#C9C9C9' : '#808089')};
  font-size: 12px;
  line-height: 18px;
`;

const Description = styled.p`
  color: ${props => (props.disabled ? '#C9C9C9' : '#393540')};
  font-size: 12px;
  line-height: 18px;
  margin-top: 6px;
`;

const Discount = styled.p`
  color: #232027;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
`;

const BodyCouponWrapper = styled(FlexColumn)`
  gap: 16px;
  padding: 24px;

  ${device.down.lg`
    padding: 16px;
  `}
`;

export const BodyCoupon = ({
  currentCoupon,
  setCurrentCoupon,
  dataCalcService,
  selectedService,
  selectedCoupon
}) => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (dataCalcService?.total_amount > 0) {
      getCoupons();
    } else {
      setLoading(false);
    }
  }, [dataCalcService?.total_amount]);

  useEffect(() => {
    if (Object.keys(selectedCoupon || {}).length > 0) {
      setCurrentCoupon(selectedCoupon);
    }
  }, [selectedCoupon]);

  const getCoupons = async () => {
    setLoading(true);
    const resp = await couponServices.getMyCoupons({
      site_id: Constant.siteId,
      category_id: Constant.posting_categories.category_id,
      subcategory_id: Constant.posting_categories.subcategory_id,
      service_code: selectedService?.service_code,
      service_quantity: dataCalcService?.quantity,
      amount: dataCalcService?.total_amount,
      invoice_type_id: selectedService?.invoice_type
    });
    if (resp.success) {
      setCoupons(resp.data || []);
    }
    setLoading(false);
  };

  const getActiveCheckbox = coupon => {
    if (coupon?.id == currentCoupon?.id) {
      return '/icons/form/tick-green.svg';
    } else {
      return '/icons/form/radio-uncheck.svg';
    }
  };

  const onSelectCoupon = coupon => {
    if (!coupon.is_disabled) {
      setCurrentCoupon(coupon);
    }
  };

  if (loading)
    return (
      <BodyCouponWrapper>
        <ModalLoader />
      </BodyCouponWrapper>
    );

  return (
    <>
      {coupons?.length > 0 && !loading ? (
        <BodyCouponWrapper>
          {coupons?.map(coupon => (
            <CouponWrapper
              onClick={() => onSelectCoupon(coupon)}
              key={coupon.id}
              disabled={coupon.is_disabled}
            >
              <LeftTag disabled={coupon.is_disabled}>
                <CouponTitle>Mã thưởng</CouponTitle>
                <CouponCode>{coupon?.code}</CouponCode>
              </LeftTag>
              <RightTag>
                <DiscountWrapper disabled={coupon.is_disabled}>
                  <Discount>Giảm {coupon?.amount_display}</Discount>
                  <Image
                    src={getActiveCheckbox(coupon)}
                    width={24}
                    height={24}
                    alt=""
                    className="checkbox"
                  />
                </DiscountWrapper>
                <Expired disabled={coupon.is_disabled}>
                  Hạn sử dụng đến {coupon?.expired_display}
                </Expired>
                <Description disabled={coupon.is_disabled}>
                  {coupon?.description}
                </Description>
              </RightTag>
            </CouponWrapper>
          ))}
        </BodyCouponWrapper>
      ) : (
        <EmptyCoupon>
          <div className="content">
            <div className="image">
              <Image
                src="/images/buy-service/empty-coupon.png"
                alt="empty coupon"
                fill
                priority={true}
                quantity={100}
              />
            </div>
            <p>Bạn chưa có mã giảm giá nào</p>
          </div>
        </EmptyCoupon>
      )}
    </>
  );
};

const iconClose = `/icons/close-white.svg`;
const TooltipGolden = styled.div`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 8px 12px;
  background-color: #252525;
  border-radius: 8px;
  position: absolute;
  pointer-events: none;
  z-index: 101;
  ${device.down.lg`
    right: 10px;
  `}

  &::before {
    content: '';
    width: 12px;
    height: 7px;
    background-color: #252525;
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    top: -7px;
    right: 10px;
    ${props =>
      !props.hasLock &&
      css`
        clip-path: polygon(0% 0%, 100% 0%, 50% 100%);
        bottom: -10px;
        top: unset;
      `}
  }
  .content {
    display: flex;
    flex-direction: column;
    gap: 4px;
    .tooltip-price {
      color: #ff8641;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
    }
  }
  .tooltip-icon {
    width: 16px;
    height: 16px;
  }
  .close {
    position: relative;
    z-index: 1;
    min-width: 20px;
    height: 20px;
    cursor: pointer;
    background: url('${iconClose}') no-repeat center center;
    pointer-events: auto;
  }
`;

export const ToolTipContent = ({
  hasLock = true,
  content,
  onClose,
  style,
  tooltipRef = null
}) => {
  return (
    <TooltipGolden style={style} hasLock={hasLock} ref={tooltipRef}>
      {hasLock && (
        <img
          className="tooltip-icon"
          src={`/icons/20/clock-fire.svg`}
          alt=""
          width={16}
          height={16}
        />
      )}

      <div className="content">{content}</div>
      <div
        className="close"
        onClick={e => {
          onClose(e);
        }}
      />
    </TooltipGolden>
  );
};
