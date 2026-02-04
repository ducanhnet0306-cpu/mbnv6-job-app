import { Button } from '@/components/common/form';
import { SERVICE_ID } from '@/resources';
import React from 'react';
import Slider, { Settings } from 'react-slick';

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

interface RowsProps {
  [key: string]: any;
}

interface Props {
  data: PriceCompareItem[];
  onAddToCart: (item: PriceCompareItem) => void;
  cartItems: CartItems[];
  rows: RowsProps[];
  rowBg: {
    [key: string]: string;
  };
  getDisabledFree: (service_id: number) => void;
}

const PriceCompareMobile = ({
  data,
  onAddToCart,
  cartItems,
  rows,
  rowBg,
  getDisabledFree
}: Props) => {
  const sliderSettings: Settings = {
    dots: true,
    arrows: false,
    infinite: false,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipe: true,
    appendDots: dots => (
      <div className="mt-4">
        <ul className="flex items-center justify-center gap-2 list-none p-0 m-0">
          {dots}{' '}
        </ul>
      </div>
    ),
    customPaging: () => <div className="dot" />
  };

  const renderValue = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <img
          src="/icons/16/check-double.svg"
          alt=""
          className="w-[20px] h-[20px]"
        />
      ) : (
        <span className="text-[14px]">-----</span>
      );
    }

    if (Array.isArray(value)) {
      return (
        <div className="flex flex-col">
          {value.map((v, index) => (
            <p
              key={index}
              className={`${
                index === 0 ? 'text-[14px]' : 'text-[12px] text-[#858585]'
              } leading-[21px] text-center`}
            >
              {v}
            </p>
          ))}
        </div>
      );
    }

    return <p className="text-[14px]">{value}</p>;
  };

  const getActiveService = (item: PriceCompareItem) => {
    let ids: number[] = [];
    cartItems?.forEach(i => ids.push(i.service_id));

    if (ids.includes(item?.service_id)) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className="md:hidden buy-service-slider">
      <Slider {...sliderSettings}>
        {data.map((pkg, i) => (
          <div key={pkg.service_id}>
            {/* HEADER */}
            <div className={`pb-4 flex flex-col gap-1 items-center bg-white`}>
              <p className="text-[18px] leading-[27px] font-semibold whitespace-nowrap">
                {pkg.name}
              </p>
              <p className="text-[#084AB9] text-[18px] leading-[27px] font-semibold">
                {pkg.amount}
              </p>
              <div className="flex gap-1 items-center">
                <p className="line-through text-[15px] text-[#767676]">
                  {pkg.display_amount}
                </p>
                {pkg.discount > 0 ? (
                  <div className="flex items-center bg-[#D93843] rounded-[4px] px-1 h-[15px]">
                    <p className="text-[10px] font-semibold text-[#fff]">
                      -{pkg.discount}%
                    </p>
                  </div>
                ) : (
                  <div className="w-[22px] h-[22px]"></div>
                )}
              </div>
            </div>

            {/* BODY (Label + Value) */}
            {rows.map((f, index) => (
              <div
                key={index}
                className={`grid grid-cols-[1fr_auto] px-4 py-3 border-b text-sm ${
                  rowBg[f.group]
                }`}
              >
                <span
                  className={`text-[14px] w-[200px] ${
                    f?.is_bold && 'font-semibold'
                  } `}
                >
                  {f.label}
                </span>
                <span className="flex items-center justify-center">
                  {renderValue(pkg[f.key as keyof PriceCompareItem] as any)}
                </span>
              </div>
            ))}

            {/* BUTTON */}
            <div className={`py-[12px] px-[8px] bg-[#FFF7F7]`}>
              <Button
                variant={getActiveService(pkg) ? 'solidBlue' : 'outline'}
                onClick={() => onAddToCart(pkg)}
                disabled={getDisabledFree(pkg.service_id) ?? false}
              >
                {getActiveService(pkg) ? 'Đã chọn' : 'Chọn mua'}
              </Button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default PriceCompareMobile;
