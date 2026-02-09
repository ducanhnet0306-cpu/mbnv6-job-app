import { Button } from '@/components/common/form';
import Image from 'next/image';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import { useEffect } from 'react';
import { gaPurchase } from '@/utils/ga-checkout';
import { manageServices } from '@/services';
import queryString from 'query-string';
import { useRouter } from 'next/navigation';

/* ---------------- Types ---------------- */

type Classified = {
  id?: number;
  [key: string]: any;
};

type CategoryConfig = Record<string, unknown>;

type EventPurchase = {
  amount: number;
  cart: unknown;
  coupon: unknown;
};

type PaymentSuccessProps = {
  classified: Classified | null;
  categoryConfig?: CategoryConfig | null;
};

/* ---------------- Component ---------------- */

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
  classified,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext() as {
    state: {
      common: { isMobile: boolean };
      user: { self: unknown };
    };
  };

  const router = useRouter();

  useEffect(() => {
    if (!categoryConfig) return;

    const eventPurchase = getEventPurchaseData();
    if (!eventPurchase) return;

    let isMounted = true;

    const processEventPurchase = async () => {
      try {
        const hash = parseHashParams(window.location.hash);

        const paymentData = {
          amount: eventPurchase.amount,
          tran_code: (hash?.tran_code as string) || ''
        };

        const resp = await manageServices.getClassifieds({
          classified_id: classified?.id,
          site_id: Constant.siteId
        });

        if (!isMounted) return;

        if (resp?.success && resp.data?.length > 0) {
          gaPurchase(
            'purchase',
            categoryConfig,
            self,
            paymentData,
            resp.data[0],
            eventPurchase.cart,
            eventPurchase.coupon
          );

          setTimeout(() => {
            localStorage.removeItem('event-purchase');
          }, 5000);
        }
      } catch {
        if (!isMounted) return;
      }
    };

    processEventPurchase();

    return () => {
      isMounted = false;
    };
  }, [categoryConfig, classified?.id]);

  /* ---------------- Helpers ---------------- */

  const getEventPurchaseData = (): EventPurchase | null => {
    try {
      const data = localStorage.getItem('event-purchase');
      return data ? (JSON.parse(data) as EventPurchase) : null;
    } catch {
      return null;
    }
  };

  const parseHashParams = (locationHash: string) => {
    return queryString.parse(locationHash);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="w-full h-[100dvh] m-0 max-w-[800px] lg:h-[640px] mx-auto lg:mt-6 lg:mb-[120px] bg-white flex flex-col items-center gap-8 rounded-2xl pt-8">
      <div className="flex flex-col items-center justify-center gap-2 mb-3">
        <div className="relative w-[247px] h-[192px]">
          <Image src="/images/buy-service/payment-success-2.png" alt="" fill />
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-[15px] leading-[22.5px] text-center font-semibold">
            Cảm ơn bạn đã mua dịch vụ
          </p>
          <p className="text-[15px] leading-[22.5px] text-center">
            Giao dịch đang được xác nhận, tin đăng sẽ hiển thị sau ít phút
          </p>
        </div>
      </div>

      <Button
        variant="solidGreen"
        style={{ width: isMobile ? '270px' : '320px' }}
        onClick={() => router.push(Resources.pages.manageListing)}
      >
        Đến trang quản lý tin
      </Button>
    </div>
  );
};

export default PaymentSuccess;
