import React, { useEffect, useState } from 'react';
import {
  LoadingWrapper,
  PurchaseServiceContainer,
  PurchaseTitle
} from './style';
import Meta from '../common/seo/meta';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { useAppContext } from '@/context';
import { AccountNavigator } from '../account/style';
import queryString from 'query-string';
import ServiceList from './service-list';
import CheckoutCard from './checkout-card';
import ServiceDetail from './service-detail';
import PaymentSuccess from './payment-success';
import Payment from './payment';
import {
  classifiedServices,
  couponServices,
  invoiceServices,
  serviceServices
} from '@/services';
import { toast } from 'react-toastify';
import PopupCoupon from './common/popup-coupon';
import Cart from './cart';
import ConfirmExitPopup from './confirm-exit-popup';
import ExpiredServicePopup from './expired-service-popup';

const defaultCart = {
  // Giá gốc chưa khuyến mãi.
  amount: 0,
  // Tổng giảm giá bao gồm coupon, chiết khấu lượt mua.
  discount_amount: 0,
  // Giảm giá từ coupon.
  coupon_amount: 0,
  // Tổng tiền cần thanh toán sau giảm giá bao gồm coupon, chiết khấu lượt mua.
  total: 0,
  // Coupon đã chọn.
  coupon: null,
  // Danh sách dịch vụ.
  items: []
};

const UrlWhiteList = ['deposit#invoice_id'];

const BuyService = () => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const [classified, setClassified] = useState({});

  const [cart, setCart] = useState(defaultCart);
  const [openCart, setOpenCart] = useState(false);

  const [openExpiredService, setOpenExpiredService] = useState(false);
  const [expiredServiceIds, setExpiredServiceIds] = useState([]);

  const [openDetailService, setOpenDetailService] = useState(false);
  const [detailService, setDetailService] = useState(null);

  const [openCoupon, setOpenCoupon] = useState(false);
  const [coupons, setCoupons] = useState([]);

  const [loadingConfig, setLoadingConfig] = useState(true);
  const [serviceSettings, setServiceSettings] = useState(null);
  // Tất cả loại dịch vụ.
  const [services, setServices] = useState([]);

  const [allowChangeUrl, setAllowChangeUrl] = useState(false);
  const [needConfirmChangeUrl, setNeedConfirmChangeUrl] = useState(false);
  const [urlToChange, setUrlToChange] = useState('');
  const [openWarningChangeUrl, setOpenWarningChangeUrl] = useState(false);

  const [buySuccess, setBuySuccess] = useState(false);
  const [invoiceId, setInvoiceId] = useState(0);

  const [openPayment, setOpenPayment] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);

  useEffect(() => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      if (hash.id > 0) {
        getClassified(hash.id);
        getServiceSetting(hash.category_id);
        getCoupons();
      }
    }
  }, [location.hash]);

  useEffect(() => {
    setNeedConfirmChangeUrl(cart.items.length > 0);
  }, [cart.items.length]);

  useEffect(() => {
    if (needConfirmChangeUrl) {
      router.events.on('routeChangeStart', onRouterChange);
      window.addEventListener('beforeunload', preventUserCloseTab);

      return () => {
        router.events.off('routeChangeStart', onRouterChange);
        window.removeEventListener('beforeunload', preventUserCloseTab);
      };
    }
  }, [needConfirmChangeUrl]);

  useEffect(() => {
    // Xác nhận thoát trang.
    if (allowChangeUrl && urlToChange) {
      router.push(urlToChange);
    }
  }, [allowChangeUrl, urlToChange]);

  const validateUrl = url => UrlWhiteList.some(u => u.indexOf(url) >= 0);

  const onRouterChange = url => {
    if (!validateUrl(url)) {
      router.events.on('routeChangeError');
      setOpenWarningChangeUrl(true);
      setUrlToChange(url);
      throw 'cancelled route change';
    }
  };

  const preventUserCloseTab = event => {
    event.preventDefault();
    event.returnValue = '';
    return null;
  };

  const getClassified = async id => {
    const resp = await classifiedServices.getBuyService({ id });
    if (resp.success) {
      setClassified(resp.data || {});
    } else {
      toast.error(resp.error?.message);
    }
  };

  const getServiceSetting = async categoryId => {
    const resp = await serviceServices.getServiceSetting({
      id: self.user_type_id,
      category_id: categoryId
    });
    if (resp.success && resp.data) {
      setServiceSettings({ ...resp.data });
      const { displays, addons, candidates } = resp.data;
      setServices([...displays, ...addons, ...candidates]);
    }
    setLoadingConfig(false);
  };

  const getCoupons = async () => {
    const resp = await couponServices.getMyCoupons({});
    if (resp.success) {
      setCoupons(resp.data || []);
    }
  };

  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const onAddToCart = service => {
    console.log('onAddToCart service', service);
    // Update cart items.
    const items = [...cart.items];
    const existedIndex = items.findIndex(
      item => item.service_id === service.service_id
    );
    if (existedIndex >= 0) {
      items[existedIndex] = service;
    } else {
      items.push(service);
    }

    onCartChanged(items, service);
  };

  const onCartChanged = (newItems, service) => {
    // Xóa mã thưởng khi update service.
    const coupon = null;

    // Tính lại thông tin giá, KM, ...
    const price = calculatePrice(newItems, coupon);
    const newCart = { ...cart, coupon, items: newItems, ...price };
    setCart(newCart);

    // Update trường hợp có dịch vụ hết hạn (api resp).
    const newExpiredServiceIds = expiredServiceIds.filter(
      service_id => service_id !== service.service_id
    );
    setExpiredServiceIds(newExpiredServiceIds);
  };

  const calculatePrice = (items, coupon) => {
    let amount = 0;
    let discount_amount = 0;
    let coupon_amount = 0;
    let total = 0;

    items.forEach(item => {
      if (!item.is_free) {
        amount += item.amount;
        discount_amount += item.discount_amount;
        total += item.amount - item.discount_amount;
      }
    });

    if (coupon) {
      coupon_amount = geCouponAmount(total, coupon);
      total -= coupon_amount;
      discount_amount += coupon_amount;
    }

    if (total < 0) {
      total = 0;
    }

    return { amount, total, discount_amount, coupon_amount };
  };

  const geCouponAmount = (total, coupon) => {
    if (!coupon || total <= 0) {
      return 0;
    }

    let discount = coupon.amount || 0;
    if (coupon.is_percent) {
      const limit = coupon.limit_max_amount || 0;
      discount = (total * discount) / 100;
      if (limit > 0 && discount > limit) {
        discount = limit;
      }
    }
    return Math.round(discount);
  };

  const onRemoveFromCart = service => {
    // Xóa item khỏi cart.
    const items = cart.items.filter(
      item => item.service_id !== service.service_id
    );

    onCartChanged(items, service);
  };

  const onOpenPayment = () => {
    setOpenPayment(true);
  };

  const preparePaymentBody = () => {
    //Lấy dịch vụ 'Hiển thị tin'.
    const serviceDisplay = cart.items?.find(
      i => i.service_id === Constant.serviceIds.display
    );

    //Lấy dịch vụ 'Add on'.
    const serviceAddOns = cart.items
      ?.filter(i => i.service_id !== Constant.serviceIds.display)
      ?.map(item => {
        const { service_id, quantity } = item;
        return { service_id, quantity };
      });

    const body = {
      classified_id: classified.id,
      service_id: Constant.serviceIds.display,
      has_free: serviceDisplay?.is_free === true,
      has_display: !!serviceDisplay,
      coupon_code: cart?.coupon?.code,
      service_add_on: serviceAddOns
    };

    // Mua dịch vụ hộ.
    if (classified.is_staff) {
      body.user = { user_id: classified.user_id, mac: classified.mac };
    }

    return body;
  };

  const onPayment = async () => {
    setLoadingPayment(true);

    const body = preparePaymentBody();

    const resp = await serviceServices.buyService(body);
    if (resp.success) {
      if (resp.data?.is_paid) {
        setBuySuccess(true);
        setInvoiceId(resp.data.id);
        setCart(defaultCart);
      } else {
        await processBuyServiceError(resp.data);
      }
    } else {
      toast.error(resp.error?.message);
    }

    setLoadingPayment(false);
  };

  const processBuyServiceError = async error => {
    // Xử lí case hết hạn dịch vụ.
    const { expired_service_ids = [], error_message } = error;

    if (error_message) {
      toast.error(error_message);
    }

    // Có dịch vụ hết hạn.
    if (expired_service_ids.length > 0) {
      setExpiredServiceIds(expired_service_ids);
      setOpenExpiredService(expired_service_ids.length > 0);
      await getClassified(classified.id);
    } else {
      // Không đủ tiền thanh toán.
      const returnUrl = `${Resources.url.rootUrl}${router.pathname}`;
      window.location.href = Resources.mbnPages.deposit({
        returnUrl,
        is_manage_VLN: true
      });
    }
  };

  const onClickCart = () => {
    setOpenCart(true);
  };

  const onChangeCoupon = coupon => {
    console.log('onChangeCoupon coupon :>> ', coupon);
    const price = calculatePrice(cart.items, coupon);
    setCart({ ...cart, ...price, coupon });
  };

  const onShowDetail = service_id => {
    console.log('onShowDetail service_id :>> ', service_id);
    setOpenDetailService(true);
    const service = services.find(s => s.service_id === service_id);
    setDetailService(service);
  };

  const onConfirmExit = () => {
    // Sau khi xác nhận thoát set 2 cờ sau để hoạt động đúng.
    setNeedConfirmChangeUrl(false);
    setAllowChangeUrl(true);
  };

  const onReSelectQuantity = () => {
    setOpenExpiredService(false);
    setOpenPayment(false);
    setOpenCart(true);
  };

  console.log('cart :>> ', cart);

  const hasCoupon = coupons?.some(c => !c.is_disabled);

  const disabledPayment =
    cart.items.length === 0 || expiredServiceIds.length > 0;

  const renderLoadingConfig = () => (
    <LoadingWrapper>
      <div className="block-spinner" />
    </LoadingWrapper>
  );

  const renderPaymentSuccess = () => <PaymentSuccess invoice_id={invoiceId} />;

  const renderBuyService = () => (
    <>
      <AccountNavigator
        title="Mua dịch vụ"
        btnLeft
        btnRight={() => {}}
        onPrev={onBack}
      />

      <PurchaseServiceContainer>
        {!isMobile && (
          <PurchaseTitle>
            <h1>Mua dịch vụ</h1>
            <p>Tuyển dụng hiệu quả với giá ưu đãi cùng Vieclam.net</p>
          </PurchaseTitle>
        )}

        <ServiceList
          classified={classified}
          onShowDetail={onShowDetail}
          onAddToCart={onAddToCart}
          onRemoveFromCart={onRemoveFromCart}
          serviceSettings={serviceSettings}
          cart={cart}
        />
      </PurchaseServiceContainer>

      {openDetailService && (
        <ServiceDetail
          onClose={() => setOpenDetailService(false)}
          service={detailService}
          classified={classified}
          onAddToCart={onAddToCart}
          cart={cart}
          serviceSettings={serviceSettings}
          isSubModal={openCart}
          hasCoupon={hasCoupon}
        />
      )}

      {openCart && (
        <Cart
          cart={cart}
          onAddToCart={onAddToCart}
          onClose={() => setOpenCart(false)}
          serviceSettings={serviceSettings}
          services={services}
          onOpenCoupon={() => setOpenCoupon(true)}
          onOpenServiceDetail={onShowDetail}
          onOpenPayment={onOpenPayment}
          coupons={coupons}
          onRemoveFromCart={onRemoveFromCart}
          hasCoupon={hasCoupon}
          classified={classified}
          expiredServiceIds={expiredServiceIds}
          disabledPayment={disabledPayment}
        />
      )}

      <CheckoutCard
        onOpenPayment={onOpenPayment}
        onClickCart={onClickCart}
        cart={cart}
        loading={loadingPayment}
        disabledPayment={disabledPayment}
      />

      {openPayment && (
        <Payment
          cart={cart}
          onPayment={onPayment}
          onClose={() => setOpenPayment(false)}
          onOpenPopupCoupon={() => setOpenCoupon(true)}
          hasCoupon={hasCoupon}
          services={services}
          loading={loadingPayment}
        />
      )}

      {openCoupon && (
        <PopupCoupon
          onChange={onChangeCoupon}
          onClose={() => setOpenCoupon(false)}
          selectedCoupon={cart.coupon}
          coupons={coupons}
        />
      )}

      {openWarningChangeUrl && (
        <ConfirmExitPopup
          onClose={() => setOpenWarningChangeUrl(false)}
          onConfirmExit={onConfirmExit}
        />
      )}

      {openExpiredService && (
        <ExpiredServicePopup
          onClose={() => setOpenExpiredService(false)}
          onReSelectQuantity={onReSelectQuantity}
        />
      )}
    </>
  );

  const renderContent = () => {
    if (loadingConfig) {
      return renderLoadingConfig();
    }

    return buySuccess && invoiceId > 0
      ? renderPaymentSuccess()
      : renderBuyService();
  };

  return (
    <>
      <Meta title="Mua dịch vụ" />

      {renderContent()}
    </>
  );
};

export default BuyService;
