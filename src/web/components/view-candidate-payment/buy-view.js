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

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const ModalContent = styled.div`
  margin: 16px 0 0 0;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;

  .title {
    display: flex;
    flex-direction: column;
    gap: 8px;

    p.desc {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;

      padding-bottom: 4px;
      border-bottom: solid 1px #ecedef;
      span {
        font-weight: 700;
      }
    }

    .content {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    }
  }
`;

const ViewList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 12px 8px;
  margin-bottom: 8px;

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
  padding: 8px 16px 8px 8px;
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
      font-weight: 700;
      line-height: 21px;
      color: var(--default);
    }

    .discount-price {
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #222222;
    }

    .price {
      font-size: 10px;
      font-style: italic;
      font-weight: 400;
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
    gap: 16px;

    input {
      width: 64px;
      height: 31px;
      padding: 4px 8px;
      border: solid 1px #dadcdf;
      border-radius: 4px;

      font-size: 15px;
      font-weight: 400;
      line-height: 23px;
      text-align: center;
    }
  }

  .result {
    display: flex;
    flex-direction: column;

    .total {
      font-size: 16px;
      font-weight: 400;
      line-height: 22px;
      color: #000;
    }

    .price {
      font-size: 10px;
      font-weight: 400;
      line-height: 15px;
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
  background: url('/icons/minus.png') center no-repeat;

  &:disabled {
    background: url('/icons/minus-disabled.png') center no-repeat;
  }
`;

const IncreaseButton = styled(StyledButton)`
  background: url('/icons/plus.png') center no-repeat;

  &:disabled {
    background: url('/icons/plus-disable.png') center no-repeat;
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
  > span {
    font-weight: 700;
    font-size: 13px;
    line-height: 19.5px;
  }
`;

export const BuyViewModal = ({
  onClose,
  backButtonTitle,
  successCallback,
  totalView,
  isSubModal,
  quantity = 5,
  setQuantity
}) => {
  const router = useRouter();
  const {
    state: {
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

  const trackingCheckout = () => {
    const service =
      services.find(
        service =>
          service.quantity_from <= quantity && quantity <= service.quantity_to
      ) || {};

    const discount = service.discount / 100;

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'begin_checkout',
      user_id: self?.id ?? null,
      ecommerce: {
        currency: 'VND',
        value: 0,
        coupon: null,
        service_type: 'Mua hồ sơ',
        discount,
        items: [
          {
            item_id: service.service_id,
            item_name: 'Mua hồ sơ',
            item_category: 'Việc làm',
            item_category2: `${quantity} lượt`,
            coupon: null,
            price: 0,
            quantity: 1,
            discount
          }
        ]
      }
    });
  };

  const trackingPurchase = data => {
    const service =
      services.find(
        service =>
          service.quantity_from <= quantity && quantity <= service.quantity_to
      ) || {};
    const discount = service.discount / 100;

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        currency: 'VND',
        value: data.amount,
        customer_type: null,
        transaction_id: data?.tran_code ?? null,
        coupon: null,
        tax: null,
        shipping: null,
        items: [
          {
            item_id: service.id,
            item_name: 'Mua hồ sơ',
            affiliation: null,
            coupon: null,
            discount,
            index: 0,
            item_brand: null,
            item_category: 'Việc làm',
            item_category2: `${quantity} lượt`,
            item_list_id: null,
            item_list_name: null,
            item_variant: null,
            location_id: null,
            price: 0,
            quantity: data.quantity
          }
        ]
      }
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
      description: 'Mua lượt xem hồ sơ ứng viên'
    };

    dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'VND',
        value: result?.totalPrice ?? 0,
        customer_type: null,
        transaction_id: null,
        coupon: null,
        tax: null,
        shipping: null,
        items: [
          {
            item_id: body.service_id,
            item_name: 'Mua hồ sơ',
            affiliation: null,
            coupon: null,
            discount: 0,
            index: 0,
            item_brand: null,
            item_category: 'Việc làm',
            item_category2: `${quantity} lượt`,
            item_list_id: null,
            item_list_name: null,
            item_variant: null,
            location_id: null,
            price: 0,
            quantity: quantity
          }
        ]
      }
    });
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
    <>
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

        <MoreOption>
          <span>Hoặc chọn số lượt mua khác:</span>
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
            </div>

            {error && <InputError>{error}</InputError>}
          </div>

          <div className="result">
            <span className="total">
              Giá: {numberWithDots(result.totalPrice)} VNĐ
            </span>
            <span className="price">{`( Đơn giá: ${numberWithDots(
              result.price
            )}VNĐ/ lượt )`}</span>
          </div>
        </InputWrapper>
      </ModalContent>
    </>
  );

  const onOtherPayment = () => {
    window.open(
      Resources.mbnPages.deposit({
        invoice_id: dataPayment.id,
        returnUrl: `${Resources.url.rootUrl}${router.asPath}`
      })
    );
  };

  return (
    <>
      <Popup
        open
        onClose={onClose}
        scrollBody={false}
        type={PopupType.pinBottom70Percent}
        headerConfig={!paymentSuccess && { title: 'Mua lượt xem' }}
        closeWhenClickOutside={false}
        height={!paymentSuccess && '508px'}
        body={paymentSuccess ? <>{renderSuccess()}</> : <>{renderPayment()}</>}
        footer={
          !paymentSuccess && (
            <Button
              variant={ButtonVariant.solidBlue}
              onClick={onClickPayment}
              disabled={loading}
            >
              Thanh toán{' '}
              {result.totalPrice > 0 && `${numberWithDots(result.totalPrice)}đ`}
            </Button>
          )
        }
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
