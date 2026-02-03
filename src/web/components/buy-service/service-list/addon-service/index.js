import { useState } from 'react';

const TooltipNotice = ({ setOpen }) => {
  return (
    <div className="absolute top-11 lg:top-10 left-0 lg:left-52 z-10 w-fit flex justify-center">
      {/* Tooltip box */}
      <div className="relative bg-gradient-to-r from-[#061B22] to-[#0B2A33] text-white rounded-xl p-4 shadow-xl animate-fadeIn">
        {/* Arrow */}
        <div className="absolute -top-2 left-[203px] lg:left-12 w-4 h-4 bg-[#061B22] rotate-45" />

        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-[-8px] right-[-8px] w-[18px] h-[18px] rounded-full bg-[#717171] flex items-center justify-center"
        >
          <img src="/icons/close-white.svg" alt="" />
        </button>

        {/* Content */}
        <p className="font-semibold text-[13px]">Lưu ý quan trọng:</p>
        <ul className="list-disc pl-5 text-[12px] space-y-1">
          <li>
            Dịch vụ mới sẽ áp dụng ngay tại thời điểm thanh toán thành công
          </li>
        </ul>
      </div>
    </div>
  );
};

const AddonService = ({ items, onAddToCart, cart }) => {
  const [openTooltip, setOpenTooltip] = useState(false);

  const getActiveService = item => {
    let ids = [];
    cart?.items?.forEach(i => ids.push(i.service_id));

    if (ids.includes(item?.service_id)) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 lg:p-6 lg:rounded-2xl bg-white mb-4 ">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 relative">
          <img src="/icons/buy-service/service-addon.svg" alt="" />
          <span className="text-black text-[18px] lg:text-2xl font-semibold leading-9">
            Dịch vụ cộng thêm
          </span>
          <img
            src="/icons/20/question.svg"
            alt=""
            className="cursor-pointer"
            onClick={() => setOpenTooltip(!openTooltip)}
          />
          {openTooltip && <TooltipNotice setOpen={setOpenTooltip} />}
        </div>
        <p className="text-[15px] lg:text-base leading-6 text-[#425466] font-sans">
          Muốn tin tuyển dụng được nhiều người thấy và ứng tuyển nhanh hơn? Hãy
          chọn ngay các dịch vụ cộng thêm dưới đây.
        </p>
      </div>

      <div className="w-full h-[1px] bg-[#DADCDF]"></div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {items &&
          items.length > 0 &&
          items.map(item => (
            <div
              key={item.service_id}
              className="flex flex-col border border-[#DADCDF] border-solid rounded-lg cursor-pointer select-none overflow-hidden relative"
              onClick={() => onAddToCart?.(item)}
            >
              <img
                src={`${
                  getActiveService(item)
                    ? '/icons/form/checkbox-green-active.svg'
                    : '/icons/form/checkbox.svg'
                } `}
                alt=""
                className="absolute top-[11px] right-[11px]"
              />

              <img
                src={`/icons/buy-service/addon/${item.service_id}.webp`}
                alt=""
              />
              <div className="flex flex-col p-4">
                <div className="flex justify-between items-center">
                  <span className="text-black text-[15px] lg:text-lg font-semibold">
                    {item.name}
                  </span>
                </div>
                <p className="text-[12px] lg:text-[14px] lg:leading-[18px] text-[#425466]">
                  {item.description}
                </p>
                <p className="text-[#084AB9] text-[15px] lg:text-lg leading-[22.5px] font-semibold lg:leading-[30px] mt-4">
                  {item.amount}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AddonService;
