'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import queryString from 'query-string';
import Meta from '../common/seo/meta';
import {
  ADDON_SERVICE,
  Constant,
  DISPLAY_SERVICE,
  Resources,
  SERVICE_ID
} from '@/resources';
import { useAppContext } from '@/context';
import { AccountNavigator } from '../account/style';
import ServiceList from './service-list';
import CheckoutCard from './checkout-card';
import ServiceDetail from './service-detail';
import PaymentSuccess from './payment-success';
import Payment from './payment';
import {
  categoryServices,
  classifiedServices,
  couponServices,
  manageServices,
  serviceServices,
  userServices
} from '@/services';
import PopupCoupon from './common/popup-coupon';
import Cart from './cart';
import ConfirmExitPopup from './confirm-exit-popup';
import ExpiredServicePopup from './expired-service-popup';
import { userAction } from '@/context/actions/user-action';
import { LoadingWrapper } from './style';
import dynamic from 'next/dynamic';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { gaPurchase } from '@/utils/ga-checkout';
import { useRouter } from 'next/navigation';
import { useAsPath } from '@/hooks/use-as-path';
import ProgressBar from '../common/progress-bar/progress-bar';

const ConfirmEmail = dynamic(() => import('./common/confirm-email'), {
  ssr: false
});

const DEFAULT_CART = {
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

const URL_WHITE_LIST = ['deposit#invoice_id'];

const BuyService = props => {
  const router = useRouter();
  const asPath = useAsPath();
  const {
    state: {
      common: { isMobile },
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [classified, setClassified] = useState({});
  const [loadingClassified, setLoadingClassified] = useState(true);
  const [detailClassified, setDetailClassified] = useState({});

  const [cart, setCart] = useState(DEFAULT_CART);

  const [openExpiredService, setOpenExpiredService] = useState(false);
  const [invalidServiceIds, setInvalidServiceIds] = useState([]);

  const [openDetailService, setOpenDetailService] = useState(false);
  const [detailService, setDetailService] = useState(null);

  const [openCoupon, setOpenCoupon] = useState(false);
  const [coupons, setCoupons] = useState([]);

  const [loadingSettings, setLoadingSettings] = useState(true);
  const [serviceSettings, setServiceSettings] = useState(null);
  // Tất cả loại dịch vụ.
  const [services, setServices] = useState([]);

  const [allowChangeUrl, setAllowChangeUrl] = useState(false);
  const [needConfirmChangeUrl, setNeedConfirmChangeUrl] = useState(false);
  const [urlToChange, setUrlToChange] = useState('');
  const [openWarningChangeUrl, setOpenWarningChangeUrl] = useState(false);
  const [categoryConfig, setCategoryConfig] = useState(null);

  const [buySuccess, setBuySuccess] = useState(false);

  const [openPayment, setOpenPayment] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [openEmail, setOpenEmail] = useState(false);
  const [showProgressBar, setShowProgressBar] = useState(false);
  const serviceRefDisplay = useRef(null);

  useEffect(() => {
    getCategoryConfig();
  }, []);

  useEffect(() => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      if (hash.id > 0) {
        // Ưu tiên case hiển thị thanh toán thành công.
        if (hash.invoice_id > 0) {
          setBuySuccess(true);
          setClassified({ id: hash.id });
        } else {
          getClassified(hash.id);
          getDetailClassified(hash.id);
          getServiceSetting();
        }
      }

      if (hash.show_progress_bar) {
        setShowProgressBar(hash.show_progress_bar);
      }
    }
  }, [location?.hash]);

  useEffect(() => {
    if (cart.amount > 0) {
      getCoupons();
    }
  }, [cart.amount]);

  useEffect(() => {
    setNeedConfirmChangeUrl(cart.items.length > 0);
  }, [cart.items.length]);

  // useEffect(() => {
  //   if (needConfirmChangeUrl) {
  //     router.events.on('routeChangeStart', onRouterChange);
  //     window.addEventListener('beforeunload', preventUserCloseTab);

  //     return () => {
  //       router.events.off('routeChangeStart', onRouterChange);
  //       window.removeEventListener('beforeunload', preventUserCloseTab);
  //     };
  //   }
  // }, [needConfirmChangeUrl]);

  useEffect(() => {
    // User xác nhận thoát trang.
    if (allowChangeUrl && urlToChange) {
      router.push(urlToChange);
    }
  }, [allowChangeUrl, urlToChange]);

  const isAddEmail = useMemo(
    () =>
      self?.id === classified?.user_id &&
      !self?.email &&
      classified?.is_second_free,
    [self, classified]
  );

  useEffect(() => {
    if (isAddEmail) {
      const itemServiceDisplay = cart?.items.find(
        item => item.service_id === SERVICE_ID.FREE
      );
      if (itemServiceDisplay?.has_free) {
        setOpenEmail(true);
      }
    }
  }, [isAddEmail, cart]);

  useEffect(() => {
    if (Object.keys(classified || {}).length === 0) return;
    if (!serviceSettings) return;

    let newItems = [];

    const allServiceDisplay = [
      ...serviceSettings.premiums,
      ...serviceSettings.standards
    ];

    const recentService = allServiceDisplay.find(
      i => i.service_id === classified.recent_service
    );

    if (recentService) {
      newItems.push(recentService);
    } else {
      newItems = [allServiceDisplay[0]];
    }

    const price = calculatePrice(newItems, null, invalidServiceIds);
    const newCart = { ...cart, items: newItems, ...price, coupon: null };
    setCart(newCart);
  }, [classified, serviceSettings]);

  // const validateUrl = url => URL_WHITE_LIST.some(u => u.indexOf(url) >= 0);

  // const onRouterChange = url => {
  //   if (!validateUrl(url)) {
  //     router.events.on('routeChangeError');
  //     setOpenWarningChangeUrl(true);
  //     setUrlToChange(url);
  //     throw 'cancelled route change';
  //   }
  // };

  const getCategoryConfig = async () => {
    const resp = await categoryServices.getConfig();
    if (resp.success) {
      setCategoryConfig(resp.data);
    }
  };

  const preventUserCloseTab = event => {
    event.preventDefault();
    event.returnValue = '';
    return null;
  };

  const getClassified = async id => {
    const resp = await classifiedServices.getBuyService({ id });
    if (resp.success && resp.data) {
      setClassified(resp.data);
    } else {
      toast.error(resp.error?.message || Resources.generalError);
    }
    setLoadingClassified(false);
  };

  const getServiceSetting = async () => {
    const resp = await serviceServices.getServiceSetting({
      id: self.user_type_id,
      category_id: Constant.posting_categories.category_id,
      subcategory_id: Constant.posting_categories.subcategory_id
    });
    if (resp.success && resp.data) {
      setServiceSettings({ ...resp.data });
      const { premiums, addons, standards } = resp.data;
      setServices([...premiums, ...addons, ...standards]);
    } else {
      toast.error(resp.error?.message || Resources.generalError);
    }
    setLoadingSettings(false);
  };

  const getCoupons = async () => {
    const resp = await couponServices.getMyCoupons({
      site_id: Constant.siteId,
      category_id: Constant.posting_categories.category_id,
      subcategory_id: Constant.posting_categories.subcategory_id,
      service_code: 'SERVICE_CART',
      amount: cart.amount
    });
    if (resp.success) {
      setCoupons(resp.data || []);
    }
  };

  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const onAddToCart = service => {
    // Update cart items.
    const serviceId = service.service_id;

    const isDisplayService = DISPLAY_SERVICE.includes(serviceId);
    const isAddonService = ADDON_SERVICE.includes(serviceId);

    if (!isDisplayService && !isAddonService) {
      return;
    }

    let newItems = [...cart.items];

    const existingIndex = newItems.findIndex(
      item => item.service_id === serviceId
    );

    if (isDisplayService) {
      const currentDisplayItem = newItems.find(item =>
        DISPLAY_SERVICE.includes(item.service_id)
      );

      // ===== CASE: Tin hết hạn =====
      if (classified.is_expired) {
        if (currentDisplayItem?.service_id === serviceId) {
        } else {
          newItems = newItems.filter(
            item => !DISPLAY_SERVICE.includes(item.service_id)
          );
          newItems.push(service);
        }
      } else {
        // ===== CASE: Tin chưa hết hạn =====
        // Nếu click lại item đang chọn → bỏ chọn
        if (currentDisplayItem?.service_id === serviceId) {
          newItems = newItems.filter(item => item.service_id !== serviceId);
        } else {
          newItems = newItems.filter(
            item => !DISPLAY_SERVICE.includes(item.service_id)
          );
          newItems.push(service);
        }
      }
    } else if (isAddonService) {
      // Nếu là ADDON_SERVICE: được chọn nhiều
      if (existingIndex !== -1) {
        // Nếu đã tồn tại thì remove (toggle behavior)
        newItems.splice(existingIndex, 1);
      } else {
        // Nếu chưa có thì thêm vào
        newItems.push(service);
      }
    }

    onCartChanged(newItems, service);
    setOpenDetailService(false);
  };

  const onCartChanged = (newItems, service) => {
    // Xóa mã thưởng khi update service.
    const coupon = null;

    // Update trường hợp có dịch vụ hết hạn (api resp).
    const newInvalidServiceIds = invalidServiceIds.filter(
      service_id => service_id !== service.service_id
    );
    setInvalidServiceIds(newInvalidServiceIds);

    // Tính lại thông tin giá, KM, ...
    const price = calculatePrice(newItems, coupon, newInvalidServiceIds);
    const newCart = { ...cart, coupon, items: newItems, ...price };
    setCart(newCart);
  };

  const calculatePrice = (items, coupon, excludeServices = []) => {
    let amount = 0;
    let discount_amount = 0;
    let coupon_amount = 0;
    let total = 0;

    items.forEach(item => {
      // Không tính tiền dịch vụ miễn phí và dịch vụ không hợp lệ.
      if (!item.is_free && !excludeServices.includes(item.service_id)) {
        amount += item.amount_value;
        total += item.amount_value;
        discount_amount += item.discount_amount;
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
    const items = cart.items.filter(
      item => item.service_id !== service.service_id
    );

    onCartChanged(items, service);
  };

  const onOpenPayment = () => {
    if (cart?.items?.length > 0) {
      setOpenPayment(true);
    } else {
      toast.error('Cần chọn ít nhất 1 dịch vụ để tiếp tục');
    }
  };

  const preparePaymentBody = () => {
    const serviceCart = cart.items?.map(item => {
      const { service_id, service_type } = item;
      return { service_id, service_type, quantity: 1 };
    });

    const body = {
      classified_id: classified.id,
      coupon_code: cart?.coupon?.code ? cart?.coupon?.code : '',
      description: classified.title,
      customer_id: 0,
      service_cart: serviceCart
    };

    // Mua dịch vụ hộ.
    if (classified.is_staff) {
      body.user = { user_id: classified.user_id, mac: classified.mac };
    }

    return body;
  };

  const getAccount = async () => {
    const account = await userServices.getAccount();
    if (account.success) {
      dispatch({
        type: userAction.SET_ACCOUNT,
        payload: { account: account.data }
      });
    }
  };

  const getServiceName = id => {
    switch (id) {
      case serviceSettings.addons[0]?.service_id:
        return 'Bán nhanh nhất';
      case serviceSettings.addons[1]?.service_id:
        return 'Mua Bán đề xuất';
      default:
        return 'Các gói dịch vụ đăng tin khác';
    }
  };

  const onPayment = async () => {
    setLoadingPayment(true);

    const body = preparePaymentBody();
    const items = [];
    let index = 0;
    cart?.items.forEach(item => {
      items.push({
        item_id: item.service_id,
        item_name: getServiceName(item.service_id),
        coupon: cart.coupon ?? null,
        discount: item.discount ?? null,
        index: index++,
        item_category: 'Dịch vụ đăng tin',
        price: item.amount ?? 0,
        quantity: item.quantity ?? 0
      });
    });

    gaPurchase(
      'begin_checkout',
      categoryConfig,
      self,
      { amount: cart?.total },
      detailClassified,
      items,
      cart.coupon
    );

    const resp = await serviceServices.buyService(body);
    if (resp.success) {
      const data = resp.data;
      if (data?.is_paid) {
        gaPurchase(
          'purchase',
          categoryConfig,
          self,
          data,
          detailClassified,
          items,
          cart.coupon
        );

        getAccount();
        setBuySuccess(true);
        setCart(DEFAULT_CART);
      } else {
        // Xử lý lưu localStorage trước khi redirect qua trang nạp tiền ở MBN để thanh toán hóa đơn
        // Mục đích dùng để tracking event purchase
        // Sau khi thanh toán thành công ở MBN -> redirect về VLN và lấy data từ local để tracking
        const dataPurchase = {
          amount: data.amount,
          cart: items,
          coupon: cart?.coupon || ''
        };
        localStorage.setItem('event-purchase', JSON.stringify(dataPurchase));
        await processBuyServiceError(resp.data);
      }
    } else {
      toast.error(resp.error?.message);
    }

    setLoadingPayment(false);
  };

  const processBuyServiceError = async data => {
    // Xử lí case hết hạn dịch vụ.
    const { invalid_service_ids = [], id: invoice_id } = data;

    // Có dịch vụ hết hạn.
    if (invalid_service_ids.length > 0) {
      setInvalidServiceIds(invalid_service_ids);
      setOpenExpiredService(invalid_service_ids.length > 0);

      // Tính lại giá tiền, xóa coupon nếu có dịch vụ hết hạn.
      const price = calculatePrice(cart.items, null, invalid_service_ids);
      setCart({ ...cart, ...price });

      await getClassified(classified.id);
    } else {
      // Không đủ tiền thanh toán.
      const returnUrl = decodeURIComponent(`${Resources.url.rootUrl}${asPath}`);
      setNeedConfirmChangeUrl(false);
      setAllowChangeUrl(true);
      const url = Resources.mbnPages.deposit({
        invoice_id,
        is_manage_VLN: true,
        returnUrl
      });
      redirectToMBN(url, true, false);
    }
  };

  const getDetailClassified = async id => {
    const resp = await manageServices.getClassifieds({
      classified_id: id,
      site_id: Constant.siteId
    });

    if (resp.success && resp.data?.length > 0) {
      setDetailClassified(resp.data[0]);
    }
  };

  const onChangeCoupon = coupon => {
    const price = calculatePrice(cart.items, coupon, invalidServiceIds);
    setCart({ ...cart, ...price, coupon });
  };

  const onShowDetail = service => {
    setOpenDetailService(true);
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
  };

  const HAS_COUPON = coupons?.some(c => !c.is_disabled);

  const onCancelModalEmail = (isSuccess = false) => {
    if (!isSuccess) {
      if (serviceRefDisplay?.current) {
        serviceRefDisplay.current.updateOption();
      }
    }
    setOpenEmail(false);
  };

  const renderLoadingConfig = () => (
    <LoadingWrapper>
      <div className="block-spinner" />
    </LoadingWrapper>
  );

  const renderPaymentSuccess = () => (
    <PaymentSuccess classified={classified} categoryConfig={categoryConfig} />
  );

  const renderBuyService = () => (
    <>
      <AccountNavigator title="Đăng tin tuyển dụng" onBack={onBack} />

      {showProgressBar && <ProgressBar currentStep={2} />}

      <div className="max-w-[1080px] mx-auto lg:mt-4 mb-[200px] relative pt-px mt-0 lg:mb-[140px]">
        <ServiceList
          onShowDetail={onShowDetail}
          onAddToCart={onAddToCart}
          serviceSettings={serviceSettings}
          cart={cart}
          classified={classified}
        />
      </div>

      {openDetailService && (
        <ServiceDetail
          onClose={() => setOpenDetailService(false)}
          service={detailService}
          onAddToCart={onAddToCart}
        />
      )}

      <CheckoutCard
        onOpenPayment={onOpenPayment}
        onChangeCoupon={onChangeCoupon}
        onRemoveFromCart={onRemoveFromCart}
        cart={cart}
        loading={loadingPayment}
        classified={classified}
        coupons={coupons}
      />

      {openPayment && (
        <Payment
          cart={cart}
          onPayment={onPayment}
          onClose={() => setOpenPayment(false)}
          onOpenPopupCoupon={() => setOpenCoupon(true)}
          hasCoupon={HAS_COUPON}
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
      {openEmail && (
        <ConfirmEmail
          open={openEmail}
          onClose={onCancelModalEmail}
          email={self?.email}
        />
      )}
    </>
  );

  const renderLoadConfigFailure = () => (
    <AccountNavigator
      title="Mua dịch vụ"
      btnLeft
      btnRight={() => {}}
      onPrev={onBack}
    />
  );

  const renderContent = () => {
    if (buySuccess) {
      return renderPaymentSuccess();
    }

    // Chưa load được thông tin services settings hoặc tin đăng thì k cho mua dịch vụ.
    if (loadingSettings || loadingClassified) {
      return renderLoadingConfig();
    }

    // Load thông tin service settings hoặc tin đăng bị lỗi thì k cho mua dịch vụ.
    const isLoadConfigFailure =
      !serviceSettings ||
      Object.keys(serviceSettings).length === 0 ||
      !classified ||
      Object.keys(classified).length === 0;

    if (isLoadConfigFailure) {
      return renderLoadConfigFailure();
    }

    return renderBuyService();
  };

  return (
    <>
      <Meta title="Mua dịch vụ" />

      {renderContent()}
    </>
  );
};

export default BuyService;
