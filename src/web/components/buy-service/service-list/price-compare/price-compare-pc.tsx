import { Button } from '@/components/common/form';
import React, { Fragment } from 'react';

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
  cellBase: string;
  borderRight: string;
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  getDisabledFree: (service_id: number) => void;
}

const PriceComparePC = ({
  data,
  onAddToCart,
  cartItems,
  rows,
  rowBg,
  cellBase,
  borderRight,
  expanded,
  setExpanded,
  getDisabledFree
}: Props) => {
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
    <div className="w-full hidden md:block">
      <div
        className={`relative transition-all duration-200 overflow-hidden rounded-[16px] border border-solid border-[#E3E3E5] ${
          expanded ? 'max-h-[2000px]' : 'lg:max-h-[315px]'
        }`}
      >
        <div
          className="grid min-w-[900px]"
          style={{ gridTemplateColumns: `192px repeat(${data.length}, 140px)` }}
        >
          {/* Header trống góc trái */}
          <div className={`${cellBase} ${borderRight} bg-white`} />

          {/* Header các gói */}
          {data.map((item, i) => (
            <div
              key={item.service_id}
              className={`p-4 flex flex-col gap-1 items-center bg-white ${
                i !== data.length - 1 && borderRight
              }`}
            >
              <p className="text-[18px] leading-[27px] font-semibold whitespace-nowrap">
                {item.name}
              </p>
              <p className="text-[#084AB9] text-[18px] leading-[27px] font-semibold">
                {item.amount}
              </p>
              <div className="flex gap-1 items-center">
                <p className="line-through text-[15px] text-[#767676]">
                  {item.display_amount}
                </p>
                {item.discount > 0 && (
                  <div className="flex items-center bg-[#D93843] rounded-[4px] px-1 h-[15px]">
                    <p className="text-[10px] font-semibold text-[#fff]">
                      -{item.discount}%
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Rows */}
          {rows.map(row => (
            <Fragment key={row.label}>
              {/* Label */}
              <div
                className={`lg:pl-[24px] pl-[16px] p-4 text-[14px] ${borderRight} ${
                  row?.is_bold && 'font-semibold'
                } ${rowBg[row.group]}`}
              >
                {row.label}
              </div>

              {/* Values */}
              {data.map((item, index) => (
                <div
                  key={item.service_id + row.key}
                  className={`p-4 flex items-center justify-center ${
                    index !== data.length - 1 && borderRight
                  } ${rowBg[row.group]}`}
                >
                  {renderValue(item[row.key as keyof PriceCompareItem] as any)}
                </div>
              ))}
            </Fragment>
          ))}

          <div className={`p-4 py-[40px] bg-[#FFF7F7] ${borderRight}`} />

          {data.map((pkg, index) => {
            return (
              <div
                key={pkg.service_id}
                className={`py-[40px] px-[8px] bg-[#FFF7F7] ${
                  index !== data.length - 1 && borderRight
                }`}
              >
                <Button
                  variant={getActiveService(pkg) ? 'solidBlue' : 'outline'}
                  onClick={() => onAddToCart(pkg)}
                  disabled={getDisabledFree(pkg.service_id) ?? false}
                  className="w-fit"
                >
                  {getActiveService(pkg) ? 'Đã chọn' : 'Chọn mua'}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
      {/* Toggle button */}
      <div
        className={`hidden lg:flex justify-center mt-4 absolute bottom-0 left-0 right-0 h-20 ${
          !expanded &&
          'bg-[linear-gradient(183deg,rgba(251,251,253,0)_2.35%,rgba(255,255,255,0.8)_38.39%,#fff_71.84%)]'
        }`}
      >
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-[#084AB9] text-[14px] flex items-center gap-2"
        >
          <p>{expanded ? 'Thu gọn' : 'Mở rộng'}</p>
          <img
            src={'/icons/24/arrow-down-more.svg'}
            alt=""
            className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </div>
  );
};

export default PriceComparePC;
