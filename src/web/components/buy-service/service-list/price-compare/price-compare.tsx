import React from 'react';
import PriceComparePC from './price-compare-pc';
import PriceCompareMobile from './price-compare-moblie';

interface PriceCompareItem {
  service_id: number;
  display_time: string;
  addon_time: string;
  is_pin: boolean;
  show_special: boolean;
  show_homepage: boolean;
  background_display: string[];
  gold_hour: string;
  normal_hour: string;
  views_candidate: string;
  name: string;
  amount: string;
  display_amount: string;
  amount_value: number;
  discount: number;
}

interface CartItems {
  [key: string]: any;
}

export interface AddonServiceItem {
  service_id: number;
  name?: string;
  [key: string]: any;
}

interface ServiceSettings {
  addons?: AddonServiceItem[];
  [key: string]: any;
}

interface Props {
  data: PriceCompareItem[];
  onAddToCart: (item: PriceCompareItem) => void;
  cartItems: CartItems[];
  expanded: boolean;
  setExpanded: (value: boolean) => void;
  getDisabledFree: (service_id: number) => void;
  serviceSettings?: ServiceSettings;
}

const rows = [
  {
    label: 'Thời gian đăng tuyển',
    key: 'display_time',
    is_bold: false,
    group: 'normal'
  },
  {
    label: 'Quyền lợi dịch vụ',
    key: 'addon_time',
    is_bold: true,
    group: 'feature'
  },
  {
    label: 'Ghim đầu các danh sách theo bộ lọc phù hợp',
    key: 'is_pin',
    is_bold: false,
    group: 'feature'
  },
  {
    label: 'Hiển thị to & nổi bật với nút ứng tuyển và điện thoại liên hệ',
    key: 'show_special',
    is_bold: false,
    group: 'feature'
  },
  {
    label:
      'Hiển thị tại box trang chủ Việc làm tốt nhất & Trong danh sách Việc làm tốt nhất',
    key: 'show_homepage',
    is_bold: false,
    group: 'feature'
  },
  {
    label: 'Hiển thị trong danh sách việc làm đề xuất theo CV',
    key: 'background_display',
    is_bold: false,
    group: 'feature'
  },
  {
    label: 'Hiển thị trong danh sách việc làm theo kết quả tìm kiếm',
    key: 'background_display',
    is_bold: false,
    group: 'feature'
  },
  {
    label: 'Quyền lợi khác',
    key: 'other_benefit',
    is_bold: true,
    group: 'extra'
  },
  {
    label: 'Đẩy tin khung giờ vàng',
    key: 'gold_hour',
    is_bold: false,
    group: 'extra'
  },
  {
    label: 'Đẩy tin khung giờ thường',
    key: 'normal_hour',
    is_bold: false,
    group: 'extra'
  },
  {
    label: 'Mở khóa xem hồ sơ',
    key: 'views_candidate',
    is_bold: false,
    group: 'extra'
  }
];

const rowBg: Record<string, string> = {
  normal: 'bg-[#FFF9EF]',
  feature: 'bg-[#F9FFF6]',
  extra: 'bg-[#FFF7F7]'
};

const cellBase = 'p-4 text-sm';
const borderRight = 'border-r border-solid border-[#E3E3E5]';

const PriceCompare = ({
  data,
  onAddToCart,
  cartItems,
  expanded,
  setExpanded,
  getDisabledFree,
  serviceSettings
}: Props) => {
  const onHandleAddToCart = (service: CartItems) => {
    const allServiceDisplay = [
      ...serviceSettings?.premiums,
      ...serviceSettings?.standards
    ];
    const getService = allServiceDisplay.find(
      a => a.service_id === service.service_id
    );
    const newService = { ...service, ...getService };
    onAddToCart(newService);
  };
  return (
    <div
      className={`flex flex-col p-4 pb-8 lg:p-6 gap-4 lg:rounded-2xl bg-white ${
        !expanded ? '' : 'lg:pb-20'
      }`}
      id="compare"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <img src="/icons/buy-service/compare-price.svg" alt="" />
          <span className="text-black text-[18px] lg:text-2xl font-semibold leading-9">
            Bảng so sánh gói Combo
          </span>
        </div>
      </div>

      <PriceComparePC
        data={data}
        onAddToCart={onHandleAddToCart}
        cartItems={cartItems}
        rows={rows}
        rowBg={rowBg}
        cellBase={cellBase}
        borderRight={borderRight}
        expanded={expanded}
        setExpanded={setExpanded}
        getDisabledFree={getDisabledFree}
      />

      <PriceCompareMobile
        data={data}
        onAddToCart={onHandleAddToCart}
        cartItems={cartItems}
        rows={rows}
        rowBg={rowBg}
        getDisabledFree={getDisabledFree}
      />
    </div>
  );
};

export default PriceCompare;
