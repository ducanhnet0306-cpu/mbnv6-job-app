import { Cart, ServiceItem } from '@/components/client/buy-service/type';

/* ---------------- Interfaces ---------------- */

interface AddonServiceProps {
  items?: ServiceItem[];
  onAddToCart?: (item: ServiceItem) => void;
  cart?: Cart;
}

/* ---------------- Component ---------------- */

const AddonService: React.FC<AddonServiceProps> = ({
  items,
  onAddToCart,
  cart
}) => {
  const activeBorder = 'border-[#078959]';
  const inactiveBorder = 'border-[#DADCDF]';

  const getActiveService = (item: ServiceItem): boolean => {
    return !!cart?.items?.some(i => i.service_id === item.service_id);
  };

  return (
    <div className="flex flex-col gap-4 p-4 lg:p-6 lg:rounded-2xl bg-white mb-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 relative">
          <img src="/icons/buy-service/service-addon.svg" alt="" />
          <span className="text-black text-[18px] lg:text-2xl font-semibold leading-9">
            Dịch vụ cộng thêm
          </span>
        </div>

        <p className="text-[15px] lg:text-base leading-6 text-[#425466] font-sans">
          Muốn tin tuyển dụng được nhiều người thấy và ứng tuyển nhanh hơn? Hãy
          chọn ngay các dịch vụ cộng thêm dưới đây.
        </p>
      </div>

      <div className="w-full h-[1px] bg-[#DADCDF]" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {items?.map((item: ServiceItem) => {
          const borderClass = getActiveService(item)
            ? activeBorder
            : inactiveBorder;
          return (
            <div
              key={item.service_id}
              className={`flex flex-col border border-solid rounded-lg cursor-pointer select-none overflow-hidden relative ${borderClass}`}
              onClick={() => onAddToCart?.(item)}
            >
              <img
                src={
                  getActiveService(item)
                    ? '/icons/form/checkbox-green-active.svg'
                    : '/icons/form/checkbox.svg'
                }
                alt=""
                className="absolute top-[11px] right-[11px]"
              />

              <img
                src={`/icons/buy-service/addon/${item.service_id}.webp`}
                alt=""
              />

              <div className="flex flex-col p-4">
                <span className="text-black text-[15px] lg:text-lg font-semibold">
                  {item.name}
                </span>
                <p className="text-[12px] lg:text-[14px] lg:leading-[18px] text-[#425466]">
                  {item.description}
                </p>
                <p className="text-[#084AB9] text-[15px] lg:text-lg font-semibold mt-4">
                  {item.amount}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AddonService;
