import React, { memo } from 'react';
import { numberWithDots } from '@/utils/common';
import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';

const DisplayItemsWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

const DisplayItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-radius: 4px;
  border: 1px solid #dadcdf;
  padding: 8px;
  width: 140px;
  height: 60px;
  cursor: pointer;

  ${device.down.md`
    width: 120px;
    height: 53px;
`}

  .title {
    display: flex;
    gap: 4px;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;

    ${device.down.md`
        font-size: 12px;
        line-height: 18px;
    `}

    .free-badge {
      background-color: #2c2d2f;
      border-radius: 10px;
      padding: 0 8px;
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      line-height: 16px;
      width: 32px;
      height: 16px;
    }
  }

  .info {
    font-size: 12px;
    line-height: 18px;

    ${device.down.md`
        font-size: 10px;
        line-height: 15px;
    `}
  }

  ${props =>
    props.disabled &&
    css`
      background-color: #ecedef;
      color: #b1b3b5;

      &:hover {
        cursor: not-allowed;
      }
      .title {
        .free-badge {
          background-color: #dadcdf;
        }
      }
    `}

  ${props =>
    props.active &&
    css`
      background-color: #effff4;
      border: 1px solid #078959;
    `}
`;

const DisplayItems = ({ onChange, options, value }) => {
  const allowClick = option => !option.is_disabled && option.id !== value?.id;

  return (
    <DisplayItemsWrapper>
      {options &&
        options.map(option => {
          return (
            <DisplayItem
              key={option.id}
              onClick={() => {
                if (allowClick(option)) onChange(option);
              }}
              disabled={option.is_disabled}
              active={option.id === value?.id}
            >
              <div className="title">
                {option.is_free ? (
                  <>
                    <span>{option.description}</span>
                    <span className="free-badge">
                      {option.used}/{option.max_limit}
                    </span>
                  </>
                ) : (
                  <span>{option.quantity} ngày</span>
                )}
              </div>

              <div className="info">
                {option.is_free
                  ? `Hiển thị ${option.quantity} ngày`
                  : `Giá: ${option.description}`}
              </div>
            </DisplayItem>
          );
        })}
    </DisplayItemsWrapper>
  );
};

export default memo(DisplayItems);
