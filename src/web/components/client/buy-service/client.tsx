'use client';

import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import queryString from 'query-string';
import {
  ADDON_SERVICE,
  Constant,
  DISPLAY_SERVICE,
  Resources,
  SERVICE_ID
} from '@/resources';
import { useAppContext } from '@/context';
import {
  categoryServices,
  classifiedServices,
  couponServices,
  manageServices,
  serviceServices,
  userServices
} from '@/services';
import { userAction } from '@/context/actions/user-action';
import dynamic from 'next/dynamic';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { gaPurchase } from '@/utils/ga-checkout';
import { useRouter } from 'next/navigation';
import { useAsPath } from '@/hooks/use-as-path';
import useNavigationGuard from '@/hooks/use-navigation';
import {
  BuyServiceClientProps,
  Cart,
  CategoryConfig,
  Classified,
  Coupon,
  ServiceItem,
  ServiceSettings
} from './type';
import PaymentSuccess from '@/components/buy-service/payment-success';
import { AccountNavigator } from '@/components/account/style';
import ProgressBar from '@/components/common/progress-bar/progress-bar';
import ServiceList from '@/components/buy-service/service-list';
import CheckoutCard from '@/components/buy-service/checkout-card';

const ConfirmEmail = dynamic(
  () => import('@/components/buy-service/common/confirm-email'),
  {
    ssr: false
  }
);
const PopupCoupon = dynamic(
  () => import('@/components/buy-service/common/popup-coupon'),
  {
    ssr: false
  }
);
const ConfirmExitPopup = dynamic(
  () => import('@/components/buy-service/confirm-exit-popup'),
  {
    ssr: false
  }
);
const ExpiredServicePopup = dynamic(
  () => import('@/components/buy-service/expired-service-popup'),
  {
    ssr: false
  }
);
const ServiceDetail = dynamic(
  () => import('@/components/buy-service/service-detail'),
  {
    ssr: false
  }
);
const Payment = dynamic(() => import('@/components/buy-service/payment'), {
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

const BuyServiceClient: React.FC<BuyServiceClientProps> = props => {
  const router = useRouter();
  const asPath = useAsPath();
  const {
    state: {
      user: { self, loginInfo }
    },
    dispatch
  } = useAppContext();

  const [loadingClassified, setLoadingClassified] = useState(true);
  const [openExpiredService, setOpenExpiredService] = useState(false);
  const [openDetailService, setOpenDetailService] = useState(false);
  const [openCoupon, setOpenCoupon] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(true);
  const [urlToChange, setUrlToChange] = useState('');
  const [needConfirmChangeUrl, setNeedConfirmChangeUrl] = useState(false);
  const [openWarningChangeUrl, setOpenWarningChangeUrl] = useState(false);
  const [buySuccess, setBuySuccess] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [openEmail, setOpenEmail] = useState(false);
  const [showProgressBar, setShowProgressBar] = useState(false);
  const [classified, setClassified] = useState<Classified>({});
  const [detailClassified, setDetailClassified] = useState<any>(null);
  const [cart, setCart] = useState<Cart>(DEFAULT_CART);
  const [invalidServiceIds, setInvalidServiceIds] = useState<number[]>([]);
  const [detailService, setDetailService] = useState<ServiceItem | null>(null);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [serviceSettings, setServiceSettings] = useState<
    ServiceSettings | undefined
  >(undefined);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [categoryConfig, setCategoryConfig] = useState<CategoryConfig | null>(
    null
  );
  const [currentDisplayService, setCurrentDisplayService] =
    useState<ServiceItem>({} as ServiceItem);
  const [serviceCodes, setServiceCodes] = useState<string[]>([]);

  const { confirmNavigation } = useNavigationGuard({
    needConfirmChangeUrl,
    URL_WHITE_LIST,
    setOpenWarningChangeUrl,
    setUrlToChange
  });

  useEffect(() => {
    getCategoryConfig();
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const parsed = queryString.parse(location.hash, {
        parseNumbers: true,
        parseBooleans: true
      });

      if (parsed.id && +parsed.id > 0) {
        // Ưu tiên case hiển thị thanh toán thành công.
        if (parsed.invoice_id && +parsed.invoice_id > 0) {
          setBuySuccess(true);
          setClassified({ id: +parsed.id });
        } else {
          getClassified(+parsed.id);
          getDetailClassified(+parsed.id);
          getServiceSetting();
        }
      }

      if (parsed.show_progress_bar) {
        setShowProgressBar(parsed.show_progress_bar as boolean);
        localStorage.setItem(
          'show-progress-bar',
          parsed.show_progress_bar as string
        );
      }
    }
  }, [window.location?.hash]);

  const isAddEmail = useMemo(
    () =>
      self?.id === classified?.user_id &&
      !loginInfo?.email_verified &&
      classified?.is_second_free,

    [self, classified, loginInfo]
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
    setNeedConfirmChangeUrl(cart?.items.length > 0 && !showProgressBar);
  }, [cart?.items, showProgressBar]);

  useEffect(() => {
    if (Object.keys(classified || {}).length === 0) return;
    if (!serviceSettings) return;
    if (!classified.is_expired) return;

    let newItems = [];

    const allServiceDisplay = [
      ...serviceSettings.premiums,
      ...serviceSettings.standards
    ];

    const recentService = allServiceDisplay.find(
      i => i.service_id === classified.recent_service
    );

    const defaultService = allServiceDisplay[0];

    const shouldUseRecent =
      recentService &&
      (recentService.service_id !== SERVICE_ID.FREE || recentService.has_free);

    const serviceToUse = shouldUseRecent ? recentService : defaultService;

    setCurrentDisplayService(serviceToUse);
    newItems = [serviceToUse];
    const newServiceCodes = buildServiceCodes(newItems);

    const price = calculatePrice(newItems, null, invalidServiceIds);
    const newCart = { ...cart, items: newItems, ...price, coupon: null };
    setCart(newCart);
    setServiceCodes(newServiceCodes);
  }, [classified, serviceSettings]);

  useEffect(() => {
    if (!currentDisplayService?.service_code) return;
    if (!serviceCodes.length) return;

    getCoupons(serviceCodes);
  }, [serviceCodes]);

  const getCategoryConfig = async () => {
    const resp = await categoryServices.getConfig();
    if (resp.success) {
      setCategoryConfig(resp.data);
    }
  };

  const getClassified = async (id: number) => {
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

  const getCoupons = async (serviceCodes: string[]) => {
    const resp = await couponServices.getMyCoupons({
      site_id: Constant.siteId,
      category_id: Constant.posting_categories.category_id,
      subcategory_id: Constant.posting_categories.subcategory_id,
      service_code: 'SERVICE_CART',
      amount: cart.amount,
      service_codes: serviceCodes,
      invoice_type_id: 5
    });
    if (resp.success) {
      setCoupons(resp.data || []);
    }
  };

  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const buildServiceCodes = (items: ServiceItem[]): string[] => {
    let displayCode: string | null = null;
    const addonCodes: string[] = [];

    items.forEach(item => {
      if (!item.service_code) return;

      if (DISPLAY_SERVICE.includes(item.service_id)) {
        displayCode = item.service_code; // luôn chỉ giữ 1
      }

      if (ADDON_SERVICE.includes(item.service_id)) {
        addonCodes.push(item.service_code);
      }
    });

    return [...(displayCode ? [displayCode] : []), ...addonCodes];
  };

  const onAddToCart = (service: ServiceItem) => {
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
          setCoupons([]);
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

    const newServiceCodes = buildServiceCodes(newItems);

    onCartChanged(newItems, service);
    setOpenDetailService(false);
    setCurrentDisplayService(service);
    setServiceCodes(newServiceCodes);
  };

  const onCartChanged = (newItems: ServiceItem[], service: ServiceItem) => {
    // Xóa mã thưởng khi update service.
    const coupon = null;

    // Update trường hợp có dịch vụ hết hạn (api resp).
    const newInvalidServiceIds: number[] = invalidServiceIds.filter(
      service_id => service_id !== service.service_id
    );
    setInvalidServiceIds(newInvalidServiceIds);

    // Tính lại thông tin giá, KM, ...
    const price = calculatePrice(newItems, coupon, newInvalidServiceIds);
    const newCart = { ...cart, coupon, items: newItems, ...price };
    setCart(newCart);
  };

  const calculatePrice = (
    items: ServiceItem[],
    coupon: Coupon | null,
    excludeServices: number[] = []
  ) => {
    let amount = 0;
    let discount_amount = 0;
    let coupon_amount = 0;
    let total = 0;

    items.forEach((item: ServiceItem) => {
      // Không tính tiền dịch vụ miễn phí và dịch vụ không hợp lệ.
      if (
        item &&
        !item.has_free &&
        !excludeServices.includes(item.service_id)
      ) {
        amount += item.unit_amount;
        total += item?.amount_value;
        discount_amount += item?.discount_amount;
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

  const geCouponAmount = (total: number, coupon: Coupon | null): number => {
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

  const onRemoveFromCart = (service: ServiceItem) => {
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
      service_cart: serviceCart,
      user: {}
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

  const getServiceName = (id: number) => {
    if (!serviceSettings) return '';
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
    const items: any = [];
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
        localStorage.removeItem('show-progress-bar');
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

  const processBuyServiceError = async (data: any) => {
    // Xử lí case hết hạn dịch vụ.
    const { invalid_service_ids = [], id: invoice_id } = data;

    // Có dịch vụ hết hạn.
    if (invalid_service_ids.length > 0) {
      setInvalidServiceIds(invalid_service_ids);
      setOpenExpiredService(invalid_service_ids.length > 0);

      // Tính lại giá tiền, xóa coupon nếu có dịch vụ hết hạn.
      const price = calculatePrice(cart.items, null, invalid_service_ids);
      setCart({ ...cart, ...price, items: [], coupon: null });

      if (classified.id) await getClassified(classified.id);
    } else {
      // Không đủ tiền thanh toán.
      const returnUrl = decodeURIComponent(`${Resources.url.rootUrl}${asPath}`);
      setNeedConfirmChangeUrl(false);
      const url = Resources.mbnPages.deposit({
        invoice_id,
        is_manage_VLN: true,
        returnUrl
      });
      redirectToMBN(url, true, false);
    }
  };

  const getDetailClassified = async (id: number) => {
    const resp = await manageServices.getClassifieds({
      classified_id: id,
      site_id: Constant.siteId
    });

    if (resp.success && resp.data?.length > 0) {
      setDetailClassified(resp.data[0]);
    }
  };

  const onChangeCoupon = (coupon: Coupon | null) => {
    const price = calculatePrice(cart.items, coupon, invalidServiceIds);
    setCart({ ...cart, ...price, coupon });
  };

  const onShowDetail = (service: ServiceItem) => {
    setOpenDetailService(true);
    setDetailService(service);
  };

  const onConfirmExit = () => {
    setOpenWarningChangeUrl(false);
    confirmNavigation(urlToChange);
  };

  const onReSelectQuantity = () => {
    setOpenExpiredService(false);
    setOpenPayment(false);
  };

  const onCancelModalEmail = (isSetItems: boolean) => {
    setOpenEmail(false);
    if (isSetItems) return;
    let newItems = [];
    let allServiceDisplay: ServiceItem[] = [];
    if (serviceSettings) {
      allServiceDisplay = [
        ...serviceSettings.premiums,
        ...serviceSettings.standards
      ];
    }

    const recentService = allServiceDisplay.find(
      i => i.service_id === classified.recent_service
    );

    if (recentService) {
      newItems.push(recentService);
    } else {
      newItems = [allServiceDisplay[0]];
    }

    setCart({ ...cart, items: newItems });
  };

  const renderLoadingConfig = () => (
    <div className="absolute top-0 z-10 flex items-center justify-center w-full h-full">
      <div className="block-spinner" />
    </div>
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

      {openDetailService && detailService && (
        <ServiceDetail
          onClose={() => setOpenDetailService(false)}
          service={detailService}
          onAddToCart={onAddToCart}
          isSubModal={false}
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

  return <>{renderContent()}</>;
};

export default BuyServiceClient;
