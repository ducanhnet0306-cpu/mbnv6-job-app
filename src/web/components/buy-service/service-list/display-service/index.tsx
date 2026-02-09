import {
  Cart,
  Classified,
  ServiceItem,
  ServiceSettings
} from '@/components/client/buy-service/type';
import { SERVICE_ID } from '@/resources';
import { memo } from 'react';

/* ---------------- Interfaces ---------------- */

interface ServiceItemsProps {
  items: ServiceItem[];
  getBadgeById: (id: number) => string;
  onClickService: (
    service: ServiceItem,
    e: React.MouseEvent<HTMLImageElement>
  ) => void;
  getActiveService: (item: ServiceItem) => boolean;
  onShowDetail: (item: ServiceItem) => void;
  classified?: Classified;
}

interface DisplayServiceProps {
  onAddToCart: (service: ServiceItem) => void;
  serviceSettings?: ServiceSettings;
  cart?: Cart;
  onShowDetail: (item: ServiceItem) => void;
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  classified?: Classified;
}

const ServiceItems: React.FC<ServiceItemsProps> = ({
  items,
  getBadgeById,
  onClickService,
  getActiveService,
  onShowDetail,
  classified
}) => {
  const SHOW_ITEMS = items && items?.length > 0;

  const getCheckbox = (isDisabled: boolean, item: ServiceItem) => {
    if (isDisabled) return '/icons/form/radio-disabled.svg';

    if (getActiveService(item)) {
      if (classified?.is_expired) {
        return '/icons/form/radio-green-check.svg';
      } else {
        return '/icons/form/tick-green.svg';
      }
    } else {
      return '/icons/form/radio-uncheck-2.svg';
    }
  };

  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
      {SHOW_ITEMS &&
        items.map(item => {
          const isDisabled =
            item.service_id === SERVICE_ID.FREE && !item.has_free;
          const isShowRecentBadge =
            item.service_id === classified?.recent_service &&
            getActiveService(item);
          return (
            <div
              key={item.service_id}
              className={`flex flex-col border  border-solid rounded-lg gap-1 p-4 cursor-pointer overflow-hidden select-none relative ${
                getActiveService(item)
                  ? `border-[#078959] bg-[#F7FFF7]`
                  : 'border-[#DADCDF]'
              } ${isDisabled && 'cursor-default'}`}
              onClick={() => {
                if (!isDisabled) onShowDetail(item);
              }}
            >
              {isShowRecentBadge && (
                <div className="absolute bottom-0 right-0 px-2 bg-[#078959] text-[12px] rounded-ss-lg text-[white] h-[26px] flex justify-center items-center">
                  Chọn gần nhất
                </div>
              )}
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <span
                    className={` text-[15px] lg:text-lg font-semibold ${
                      isDisabled ? 'text-[rgba(0,0,0,0.12)]' : 'text-black'
                    }`}
                  >
                    {item.name}
                  </span>

                  {getBadgeById(item.service_id) && (
                    <div
                      className={`flex justify-center items-center border border-solid rounded-[4px] px-[6px] py-[2px] ${
                        item.service_id === SERVICE_ID.TOP_ADS
                          ? 'border-[#FFC400] bg-[#FFF5C7]'
                          : 'border-[#2DC26D] bg-[#D7FAE0]'
                      }`}
                    >
                      <p className="text-xs leading-[18px]">
                        {getBadgeById(item.service_id)}
                      </p>
                    </div>
                  )}
                </div>

                <img
                  src={getCheckbox(isDisabled, item)}
                  alt=""
                  className={`cursor-pointer ${isDisabled && 'cursor-default'}`}
                  onClick={(e: React.MouseEvent<HTMLImageElement>) => {
                    if (!isDisabled) onClickService(item, e);
                  }}
                />
              </div>
              {item.description && (
                <p
                  className={`text-[12px] lg:text-[14px] lg:leading-[18px] text-[#425466] ${
                    isDisabled && 'text-[#b1b3b5]'
                  }`}
                  dangerouslySetInnerHTML={{ __html: item.description }}
                ></p>
              )}
              <div className="flex gap-1 items-center">
                <p
                  className={`text-[15px] lg:text-lg leading-[22.5px] font-semibold lg:leading-[30px] ${
                    isDisabled ? 'text-[rgba(0,0,0,0.12)]' : 'text-[#084AB9]'
                  }`}
                >
                  {item.amount}
                </p>
                <p className="text-[13px] lg:text-[15px] leading-[19.5px] lg:leading-[22.5px] text-[#767676] line-through">
                  {item.display_amount}
                </p>
                {item.discount && item.discount > 0 ? (
                  <div className="flex items-center justify-center gap-[10px] px-1 rounded bg-[#D93843]">
                    <p className="text-white text-[10px] font-semibold leading-[15px]">
                      -{item.discount}%
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
    </div>
  );
};

const DisplayService: React.FC<DisplayServiceProps> = ({
  onAddToCart,
  serviceSettings,
  cart,
  onShowDetail,
  setExpanded,
  classified
}) => {
  const scrollToCompare = () => {
    const compareElement = document.getElementById('compare');
    if (!compareElement) return;
    setExpanded(true);
    setTimeout(() => {
      compareElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }, 200);
  };

  const getBadgeById = (id: number): string => {
    if (id === SERVICE_ID.TOP_ADS) return 'Xem nhiều nhất';
    if (id === SERVICE_ID.PRO) return 'Mua nhiều nhất';

    return '';
  };

  const onClickService = (
    service: ServiceItem,
    e: React.MouseEvent<HTMLImageElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(service);
  };

  const getActiveService = (item: ServiceItem): boolean => {
    return !!cart?.items?.some(i => i.service_id === item.service_id);
  };

  return (
    <div className="flex flex-col gap-4 p-4 lg:p-6 lg:rounded-2xl bg-white mb-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <img src="/icons/buy-service/service-display.svg" alt="" />
          <span className="text-black text-2xl font-semibold leading-9">
            Dịch vụ tuyển dụng
          </span>
        </div>
        <p className="text-[15px] lg:text-base leading-6 text-[#425466] font-sans">
          Nâng tầm tin tuyển dụng của bạn với các gói hiển thị nổi bật, giúp
          tăng lượt xem và tỷ lệ ứng tuyển.
        </p>
        <div
          className="flex gap-1 items-center cursor-pointer justify-end lg:hidden"
          onClick={scrollToCompare}
        >
          <p className="text-[14px] leading-[21px] text-[#084AB9]">
            So sánh các gói Combo
          </p>
          <img src="/icons/24/arrow-down-more.svg" alt="" />
        </div>
      </div>

      <div className="w-full h-[1px] bg-[#DADCDF]"></div>

      <div className="flex flex-col gap-4 mb-4">
        <div className="flex justify-between gap-2 items-center">
          <p className="text-black text-xl font-semibold leading-[30px]">
            Tuyển hiệu suất cao
          </p>
          <div
            className="lg:flex hidden gap-1 items-center cursor-pointer"
            onClick={scrollToCompare}
          >
            <p className="text-[14px] leading-[21px] text-[#084AB9]">
              So sánh các gói Combo
            </p>
            <img src="/icons/24/arrow-down-more.svg" alt="" />
          </div>
        </div>

        <ServiceItems
          items={serviceSettings?.premiums || []}
          getBadgeById={getBadgeById}
          onClickService={onClickService}
          getActiveService={getActiveService}
          onShowDetail={onShowDetail}
          classified={classified}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between gap-2 items-center">
          <p className="text-black text-xl font-semibold leading-[30px]">
            Tuyển tiết kiệm
          </p>
        </div>

        <ServiceItems
          items={serviceSettings?.standards || []}
          getBadgeById={getBadgeById}
          onClickService={onClickService}
          getActiveService={getActiveService}
          onShowDetail={onShowDetail}
          classified={classified}
        />
      </div>
    </div>
  );
};

export default memo(DisplayService);
