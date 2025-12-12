import { Button, ButtonVariant, InputError } from '@/components/common/form';
import { Constant, Resources } from '@/resources';
import { jobServices } from '@/services';
import { numberOnly, numberWithDots } from '@/utils/common';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import styled, { css } from 'styled-components';
import { useRouter } from 'next/router';
import { device } from '@/styles/break-points';
import Popup, { PopupType } from '../common/popup';
import { useAppContext } from '@/context';
import BodyCoupon from './coupon';
import Image from 'next/image';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const ModalContent = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;

  .title {
    display: flex;
    flex-direction: column;
    gap: 8px;

    p.desc {
      font-size: 14px;
      line-height: 21px;
      padding-bottom: 16px;
      border-bottom: solid 1px #ecedef;
      span {
        font-weight: 600;
      }
    }

    .content {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    }
  }

  ${device.down.lg`
    padding: 16px;
  `}
`;

const ViewList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 12px 8px;
  padding-bottom: 16px;
  border-bottom: solid 1px #ecedef;

  ${device.down.lg`
    margin-bottom: 0;
  `}
`;

const priceItemActiveCss = css`
  background-color: #dcf4fd;
  border-color: var(--default);
`;

const PriceItemWrapper = styled.div`
  width: calc(50% - 4px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid #b1b3b5;
  border-radius: 4px;
  cursor: pointer;

  ${props => props.active && priceItemActiveCss}

  .detail {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .quantity {
      font-size: 14px;
      font-weight: 600;
      line-height: 21px;
      color: var(--default);
    }

    .discount-price {
      font-size: 12px;
      font-weight: 600;
      line-height: 18px;
      color: #222222;
    }

    .price {
      font-size: 10px;
      font-style: italic;
      line-height: 12px;
      color: #000000;
      text-decoration: line-through;
    }
  }

  .discount {
    padding: 2px 4px;
    border-radius: 4px;
    background-color: #bf1d28;

    font-size: 10px;
    font-weight: 700;
    line-height: 12px;
    color: #fff;
  }
`;

export const PriceItem = ({ item, active, onSelect }) => (
  <PriceItemWrapper
    active={active}
    onClick={() => onSelect(item.quantity_from)}
  >
    <div className="detail">
      <div className="quantity">{`${item.quantity_from} Lượt`}</div>
      <div className="discount-price">{`${numberWithDots(
        item.final_amount
      )} đ/Lượt`}</div>
      <div className="price">{`${numberWithDots(item.amount)} đ/lượt`}</div>
    </div>
    <div className="discount">{item.discount > 0 && `- ${item.discount}%`}</div>
  </PriceItemWrapper>
);

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;

  .input {
    display: flex;
    align-items: center;
    gap: 8px;

    input {
      width: 40px;
      height: 24px;
      padding: 0px 8px;
      border: solid 1px #dadcdf;
      border-radius: 4px;

      font-size: 15px;
      line-height: 23px;
      text-align: center;
    }

    .price {
      color: #000;
      font-size: 12px;
      line-height: 18px;
    }
  }
`;

const StyledButton = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 40px;
  border: solid 1px var(--default);
  background-color: #dcf4fd;

  &:disabled {
    border-color: #b4cffe;
    cursor: not-allowed;
  }
`;

const DecreaseButton = styled(StyledButton)`
  background: url('/icons/24/minus.svg') center no-repeat;
  border-radius: 0px;
  border: none;

  &:disabled {
    background: url('/icons/24/minus-disabled.svg') center no-repeat;
  }
`;

const IncreaseButton = styled(StyledButton)`
  background: url('/icons/24/plus.svg') center no-repeat;
  border-radius: 0px;
  border: none;

  &:disabled {
    background: url('/icons/24/plus-disabled.svg') center no-repeat;
  }
`;

const PaymentSuccess = styled.div`
  position: relative;
  padding: 32px 16px;
  text-align: center;

  .close-button {
    position: absolute;
    top: 16px;
    right: 16px;
  }

  h3 {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  img {
    margin-bottom: 24px;
  }

  .title_decs {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;

    span {
      font-weight: 700;
    }
  }
`;

const MoreOption = styled.div`
  margin-top: 4px;
  > span {
    font-weight: 600;
    font-size: 13px;
    line-height: 19.5px;
    color: #000;
  }
`;

const FooterWrapper = styled(FlexColumn)`
  width: 100%;
`;

const CouponZone = styled(FlexRow)`
  gap: 12px;
  align-items: center;
  justify-content: flex-end;
  padding: 18px 24px 18px;
  cursor: pointer;
  user-select: none;
`;

const ZoneTitle = styled(FlexRow)`
  gap: 4px;
  align-items: center;

  > span {
    font-size: 15px;
    line-height: 22px;
  }
`;

const ZoneClick = styled(FlexRow)`
  align-items: center;
  > span {
    color: #084ab9;
    font-size: 13px;
    line-height: 20px;
  }
`;

const SelectCouponWrapper = styled(FlexRow)`
  gap: 4px;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid #084ab9;
`;

const CouponDiscount = styled.p`
  color: #084ab9;
  font-size: 12px;
  line-height: 18px;
`;

const BuyZone = styled(FlexRow)`
  justify-content: space-between;
  padding: 12px 24px 24px;
  border-top: 1px solid #ebebf0;
`;

const PriceWrapper = styled(FlexRow)`
  gap: 28px;
  align-items: center;

  .total,
  .price {
    font-size: 14px;
    line-height: 21px;
  }

  .price {
    font-weight: 600;
  }
`;

export const BuyViewModal = ({
  onClose,
  successCallback,
  totalView,
  quantity = 5,
  setQuantity
}) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const [services, setServices] = useState([]);
  // displayServices là danh sách service có khuyến mãi.
  const [displayServices, setDisplayServices] = useState([]);
  const [minQuantity, setMinQuantity] = useState(1);
  const [maxQuantity, setMaxQuantity] = useState(9999);
  const [result, setResult] = useState({ totalPrice: 0, price: 0 });
  const [error, setError] = useState('');
  const [openOtherPayment, setOpenOtherPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [dataPayment, setDataPayment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState({});
  const [coupon, setCoupon] = useState({});
  const [openCoupon, setOpenCoupon] = useState(false);

  useEffect(() => {
    getJobServices();
    trackingAddToCard();
  }, []);

  useEffect(() => {
    if (services.length > 0) {
      calculatePrice(quantity);
    }
  }, [services, quantity]);

  const trackingAddToCard = () => {
    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'add_to_card',
      user_id: self?.id ?? null,
      ecommerce: {
        currency: 'VND',
        value: 0,
        service_type: 'Mua hồ sơ',
        items: [
          {
            item_id: null,
            item_name: null,
            item_category: 'Việc làm',
            item_category2: null,
            coupon: null,
            price: 0,
            quantity: 1,
            discount: null
          }
        ]
      }
    });
  };

  const getServiceByQuantity = () => {
    return (
      services.find(
        x => x.quantity_from <= quantity && quantity <= x.quantity_to
      ) || {}
    );
  };

  const trackingCheckout = () => {
    const service = getServiceByQuantity();
    const discount = service.discount / 100;
    const amount = service.final_amount * quantity;
    const customerType = self.is_new ? 'new' : 'returning';

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'VND',
        value: amount,
        customer_type: customerType,
        items: [
          {
            item_id: service.service_id,
            item_name: 'Mua hồ sơ',
            item_category: 'Ứng viên',
            price: service.amount,
            quantity: quantity,
            discount: discount
          }
        ]
      },
      customer_type: customerType,
      service_type: 'Mua hồ sơ',
      user_id: self.id ?? null
    });
  };

  const trackingPurchase = data => {
    const service = getServiceByQuantity();
    const discount = service.discount / 100;
    const customerType = self.is_new ? 'new' : 'returning';

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: data.tran_code ?? null,
        currency: 'VND',
        value: data.amount ?? 0,
        customer_type: customerType,
        items: [
          {
            item_id: data.service_id,
            item_name: 'Mua hồ sơ',
            index: 0,
            item_brand: null,
            item_category: 'Ứng viên',
            price: service.amount,
            quantity: quantity,
            discount: discount
          }
        ]
      },
      customer_type: customerType,
      service_type: 'Mua hồ sơ',
      user_id: self.id ?? null
    });
  };

  const getJobServices = async () => {
    const resp = await jobServices.getJobServices();
    if (resp.success) {
      // TODO: Filter service có khuyến mãi ở client. Logic đổi phía service
      // cần điều chỉnh chỗ này.
      const minService = resp.data[0];
      if (minService) {
        setMinQuantity(minService.quantity_from);
      }
      const maxService = resp.data[resp.data.length - 1];
      if (maxService) {
        setMaxQuantity(maxService.quantity_to || 9999);
      }
      setServices(resp.data);
      setDisplayServices(resp.data.filter(s => s.discount > 0));
    }
  };

  const getServiceActive = service => service.quantity_from === +quantity;

  const onInputChange = e => onQuantityChange(+numberOnly(e.target.value));

  const onQuantityChange = value => {
    if (value >= minQuantity) {
      setError('');
    }

    setQuantity(value);
  };

  const calculatePrice = quantity => {
    const service = services.find(
      service =>
        service.quantity_from <= quantity && quantity <= service.quantity_to
    );
    if (service) {
      const totalPrice = quantity * service.final_amount;
      setResult({ totalPrice, price: service.final_amount });
    } else {
      setResult({ totalPrice: 0, price: 0 });
    }
  };

  const validQuantity = () => {
    if (quantity < minQuantity) {
      setError(`Lượt mua phải lớn hơn hoặc bằng ${minQuantity}`);
      return false;
    }

    setError('');
    return true;
  };

  const onClickPayment = () => {
    if (validQuantity()) {
      onPayment();
    }
  };

  const onPayment = async () => {
    setLoading(true);

    trackingCheckout();

    const body = {
      quantity,
      service_id: Constant.jobServiceId,
      service_date: new Date(),
      description: 'Mua lượt xem hồ sơ ứng viên',
      coupon_code: selectedCoupon.code,
      site_id: Constant.siteId
    };

    const resp = await jobServices.buyJob(body);
    if (resp.success) {
      const paymentResult = resp.data;
      if (paymentResult.is_paid) {
        trackingPurchase(resp.data);
        setPaymentSuccess(true);

        if (successCallback) {
          successCallback();
        }
      } else {
        setDataPayment(paymentResult);
        setOpenOtherPayment(true);
        if (resp.data?.warning_code == 'account_balance_is_not_enough') {
          toast.error('Số tiền trong ví không đủ để thanh toán');
        }
      }
    } else {
      toast.error(resp.error.message);
    }

    setLoading(false);
  };

  const renderSuccess = () => (
    <PaymentSuccess>
      <div className="close-button">
        <CloseIcon onClick={onClose} />
      </div>
      <h3>Mua lượt xem thành công</h3>
      <img alt="payment success" src="/images/payment-success.png" />

      <div className="title_decs">
        Bạn có <span>{totalView} lượt xem</span> có thể sử dụng
        <br />
        để mở khóa thông tin liên hệ
      </div>
      {/* <Button variant={ButtonVariant.solidBlue} onClick={onClose}>
        {backButtonTitle}
      </Button> */}
    </PaymentSuccess>
  );

  const renderPayment = () => (
    <ModalContent>
      <div className="title">
        <p className="content">Mở khoá hồ sơ sẽ cần có lượt xem.</p>
        <p className="desc">
          Hồ sơ đã mua sẽ hiển thị trong <span>Quản lý ứng viên</span> 30 ngày
        </p>
      </div>

      <MoreOption>
        <span>Chọn mua lượt xem nhanh</span>
      </MoreOption>

      <ViewList>
        {displayServices?.map(service => (
          <PriceItem
            key={service.id}
            item={service}
            active={getServiceActive(service)}
            onSelect={onQuantityChange}
          />
        ))}
      </ViewList>

      <MoreOption style={{ marginTop: 0 }}>
        <span>Hoặc chọn số lượt khác:</span>
      </MoreOption>

      <InputWrapper>
        <div>
          <div className="input">
            <DecreaseButton
              type="button"
              disabled={quantity <= minQuantity}
              onClick={() => onQuantityChange(quantity - 1)}
            />

            <input
              type="text"
              value={quantity}
              onChange={onInputChange}
              maxLength={4}
            />

            <IncreaseButton
              type="button"
              disabled={quantity >= maxQuantity}
              onClick={() => onQuantityChange(quantity + 1)}
            />

            <span className="price">{`( Đơn giá: ${numberWithDots(
              result.price
            )}đ/ lượt )`}</span>
          </div>

          {error && <InputError>{error}</InputError>}
        </div>
      </InputWrapper>
    </ModalContent>
  );

  const renderFooter = () => (
    <FooterWrapper>
      <CouponZone>
        <div
          style={{
            width: 'fit-content',
            height: '24px',
            display: 'flex',
            gap: '12px',
            alignItems: 'center'
          }}
          onClick={() => setOpenCoupon(true)}
        >
          <ZoneTitle>
            <img
              src="/icons/20/coupon-blue.svg"
              width={20}
              height={20}
              alt=""
            />
            <span>Mã khuyến mãi:</span>
          </ZoneTitle>
          <ZoneClick>
            {Object.keys(selectedCoupon || {}).length > 0 ? (
              <SelectCouponWrapper>
                <CouponDiscount>
                  -
                  {numberWithDots(
                    geCouponAmount(result.totalPrice, selectedCoupon)
                  )}
                  đ
                </CouponDiscount>
                <Image
                  src="/icons/16/x-circle-blue.svg"
                  width={16}
                  height={16}
                  alt=""
                  quality={100}
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedCoupon({});
                  }}
                />
              </SelectCouponWrapper>
            ) : (
              <span>Chọn</span>
            )}

            <img
              src="/icons/16/arrow-right-black-bold.svg"
              width={16}
              height={16}
              alt=""
            />
          </ZoneClick>
        </div>
      </CouponZone>

      <BuyZone>
        <PriceWrapper>
          <span className="total">Tổng cộng: </span>
          <span className="price">
            {totalPrice > 0 ? `${numberWithDots(totalPrice)}đ` : '0đ'}
          </span>
        </PriceWrapper>

        <Button
          variant={ButtonVariant.solidBlue}
          disabled={loading}
          style={{ width: isMobile ? '115px' : '220px' }}
          onClick={onClickPayment}
        >
          Thanh toán
        </Button>
      </BuyZone>
    </FooterWrapper>
  );

  const onOtherPayment = () => {
    const url = Resources.mbnPages.deposit({
      invoice_id: dataPayment.id,
      returnUrl: `${Resources.url.rootUrl}${router.asPath}`
    });
    redirectToMBN(url, true, true);
  };

  const setCurrentCoupon = currentCoupon => {
    if (currentCoupon.id != coupon.id) {
      setCoupon(currentCoupon);
    } else {
      setCoupon({});
    }
  };

  const onSelectCoupon = (coupon = {}) => {
    setSelectedCoupon(coupon);
    setOpenCoupon(false);
    setCoupon({});
  };

  const geCouponAmount = (total, coupon) => {
    if (!coupon || total <= 0) {
      return 0;
    }

    let discount = coupon?.amount || 0;
    if (coupon?.is_percent) {
      const limit = coupon?.limit_max_amount || 0;
      discount = (total * discount) / 100;
      if (limit > 0 && discount > limit) {
        discount = limit;
      }
    }
    return Math.round(discount);
  };

  const totalPrice =
    result.totalPrice - geCouponAmount(result.totalPrice, selectedCoupon);

  return (
    <>
      <Popup
        open
        onClose={onClose}
        scrollBody={false}
        type={
          isMobile && !paymentSuccess ? PopupType.mobileFull : PopupType.center
        }
        headerConfig={!paymentSuccess && { title: 'Mua lượt xem' }}
        closeWhenClickOutside={false}
        width={!paymentSuccess ? '560px' : '400px'}
        height={isMobile || paymentSuccess ? null : '640px'}
        body={paymentSuccess ? <>{renderSuccess()}</> : <>{renderPayment()}</>}
        footerStyle={{
          padding: '0',
          boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.20)'
        }}
        footer={!paymentSuccess && renderFooter()}
      />

      <Popup
        closeWhenClickOutside={false}
        open={openOtherPayment}
        onClose={() => setOpenOtherPayment(false)}
        scrollBody={false}
        type={PopupType.center}
        isSubModal={true}
        width="344px"
        body={
          <OtherPaymentModal
            onClickOtherPayment={onOtherPayment}
            onClose={() => setOpenOtherPayment(false)}
          />
        }
      />

      {openCoupon && (
        <Popup
          isSubModal={true}
          open={openCoupon}
          onClose={() => {
            setOpenCoupon(false);
            setCoupon({});
          }}
          scrollBody={true}
          noPadding={true}
          width="560px"
          height={isMobile ? null : '640px'}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          headerConfig={{ title: 'Mã khuyến mãi' }}
          body={
            <BodyCoupon
              currentCoupon={coupon}
              setCurrentCoupon={setCurrentCoupon}
              result={result}
              selectedCoupon={selectedCoupon}
            />
          }
          footerStyle={{ borderTop: 'none', justifyContent: 'center' }}
          footer={
            <Button
              variant={ButtonVariant.solidBlue}
              style={{ width: '360px' }}
              onClick={() => onSelectCoupon(coupon)}
            >
              Áp dụng
            </Button>
          }
        />
      )}
    </>
  );
};

const OtherPaymentContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 16px;
  text-align: center;

  .close-button {
    position: absolute;
    top: 8px;
    right: 8px;
  }

  h3 {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  p {
    font-size: 14px;
    line-height: 21px;

    &.reload-content {
      font-style: italic;

      .reload {
        cursor: pointer;
        color: var(--default);
      }
    }
  }
`;

const OtherPaymentModal = ({ onClose, onClickOtherPayment }) => {
  const onReload = () => window.location.reload();

  return (
    <OtherPaymentContent>
      <div className="close-button">
        <CloseIcon onClick={onClose} />
      </div>
      <h3>Tài khoản không đủ thanh toán</h3>

      <p>Bạn có thể chọn phương thức thanh toán khác để mua lượt xem hồ sơ</p>

      <p className="reload-content">
        (Nếu bạn đã thanh toán thành công, vui lòng{' '}
        <span className="reload" onClick={onReload}>
          Bấm vào đây
        </span>{' '}
        để tải lại trang)
      </p>

      <Button variant={ButtonVariant.solidBlue} onClick={onClickOtherPayment}>
        Thanh toán phương thức khác
      </Button>
    </OtherPaymentContent>
  );
};
