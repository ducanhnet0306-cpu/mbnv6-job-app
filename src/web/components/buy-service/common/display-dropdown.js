import { useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import Image from 'next/image';
import { useOnClickOutside } from '@/hooks/use-click-outside';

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
  min-height: 40px;
  top: 44px;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0px 1px 8px 0px rgba(0, 0, 0, 0.08);
  width: 220px;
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

  .display_name {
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

  .discount-badge {
    display: flex;
    width: 32px;
    height: 16px;
    padding: 0px 4px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 10px;
    background: #d93843;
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

      .discount-badge,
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

const DisplayDropdown = ({
  style,
  onChange,
  value,
  options,
  minValue,
  customDropdown
}) => {
  const [open, setOpen] = useState(false);

  const ref = useRef(null);

  useOnClickOutside(ref, () => {
    if (open) setOpen(false);
  });

  const onSelect = item => {
    onChange(item);
    setOpen(false);
  };

  return (
    <Dropdown ref={ref} style={style}>
      <div className="wrapper" onClick={() => setOpen(!open)}>
        {customDropdown ? (
          customDropdown
        ) : (
          <DefaultDropdown className="dropdown-value">
            <span className="value">{value?.name}</span>
            <Image
              src="/icons/16/arrow-down.svg"
              width={16}
              height={16}
              alt=""
            />
          </DefaultDropdown>
        )}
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
                <span className="display_name">{option.name}</span>
                {option.is_free ? (
                  <span className="free-badge">
                    {option.used}/{option.max_limit}
                  </span>
                ) : (
                  <>
                    {option.discount > 0 && (
                      <span className="discount-badge">
                        -{option.discount}%
                      </span>
                    )}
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
