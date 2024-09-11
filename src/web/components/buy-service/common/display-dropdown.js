import { useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import Image from 'next/image';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { toVND } from '@/utils/common';
import { Constant } from '@/resources';

const Dropdown = styled.div`
  position: relative;
  height: 100%;

  > .wrapper {
    height: 100%;
  }
`;

const DefaultDropdown = styled.div`
  padding: 0 6px;
  border-radius: 4px;
  border: 1px solid #dadcdf;
  height: 100%;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;

  span.value {
    font-size: 14px;
    line-height: 21px;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }
`;

const DropdownContent = styled.div`
  position: absolute;
  margin-top: 4px;
  min-height: 40px;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0px 1px 8px 0px rgba(0, 0, 0, 0.08);
  width: 184px;
  z-index: 10;

  ${device.down.md`
    top: 34px;
  `}
`;

const Option = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 4px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #ecf6fe;
  }

  .display-name,
  .amount {
    font-size: 14px;
    line-height: 21px;
  }

  .free-badge {
    display: flex;
    width: 32px;
    height: 16px;
    padding: 0px 4px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 10px;
    background: #000;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
  }

  ${props =>
    props.disabled &&
    css`
      background-color: #ecedef;
      color: #b1b3b5;

      &:hover {
        background-color: #ecedef;
        color: #b1b3b5;
        cursor: not-allowed;
      }

      .free-badge {
        background-color: #dadcdf;
      }
    `}

  ${props =>
    props.active &&
    css`
      background-color: #d1e7fa;

      &:hover {
        background-color: #d1e7fa;
      }
    `}
`;

const DisplayDropdown = ({ style, onChange, value, options, minValue = 0 }) => {
  const [open, setOpen] = useState(false);

  const ref = useRef(null);

  useOnClickOutside(ref, () => {
    if (open) setOpen(false);
  });

  const onSelect = item => {
    if (item.id !== value?.id) {
      // Lấy service type theo cờ is_free
      let serviceType = '';
      if (item?.is_free) {
        serviceType = 'free';
      } else {
        serviceType = 'display';
      }
      onChange({
        ...item,
        service_id: Constant.serviceIds.display,
        service_type: serviceType
      });
    }
    setOpen(false);
  };

  return (
    <Dropdown ref={ref} style={style}>
      <div className="wrapper" onClick={() => setOpen(!open)}>
        <DefaultDropdown className="dropdown-value">
          <span className="value">
            {value.is_free ? value?.description : `${value?.quantity} ngày`}
          </span>
          <Image src="/icons/16/arrow-down.svg" width={16} height={16} alt="" />
        </DefaultDropdown>
      </div>

      {open && (
        <DropdownContent>
          {options?.map((option, index) => {
            const disabled = option.is_free
              ? option.used >= option.max_limit
              : option.quantity < minValue;
            return (
              <Option
                key={index}
                onClick={() => {
                  if (!disabled) onSelect(option);
                }}
                disabled={disabled}
                active={option.id === value?.id}
              >
                {option.is_free ? (
                  <>
                    <span className="display-name">{option.description}</span>
                    <span className="free-badge">
                      {option.used}/{option.max_limit}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="display-name">{option.quantity} ngày</span>
                    <span className="amount">
                      {toVND(option.amount - option.discount_amount)}
                    </span>
                  </>
                )}
              </Option>
            );
          })}
        </DropdownContent>
      )}
    </Dropdown>
  );
};

export default DisplayDropdown;
