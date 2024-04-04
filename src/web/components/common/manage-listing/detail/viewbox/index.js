import { useOnClickOutside } from '@/hooks/use-click-outside';
import { device } from '@/styles/break-points';
import { bodyOverflow } from '@/utils/common';
import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const ViewClassified = styled.div`
  display: flex;
  gap: 4px;

  .last_child {
    ${device.down.md`
        min-width: 120px;
    `}
  }
`;

const ViewBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #f4f3f6;
  border-radius: 4px;
  padding: 4px 8px;
  width: 100%;

  .title {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    color: #64646d;

    ${device.down.md`
        font-size: 12px;
        line-height: 18px;
    `}
  }

  .content {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;

    ${device.down.md`
        font-size: 12px;
        line-height: 18px;
    `}
  }
`;

const ButtonTooltip = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .image {
    position: relative;
    display: flex;
  }
`;

const TooltipWrapper = styled.div`
  background: #454749;
  padding: 6px;
  border-radius: 2px;
  position: absolute;
  bottom: 30px;
  right: -22px;
  width: 207px;
  white-space: break-spaces;
  text-align: center;

  &::before {
    content: ' ';
    right: 22px;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
    top: 100%;
    border-top-color: var(--cement-darker);
  }
`;

const TooltipContent = styled.div`
  span {
    font-family: Arial;
    font-size: 12px;
    line-height: 14px;
    color: #ffffff;
  }
`;

const ViewBoxClassified = ({
  dataBox1,
  dataBox2,
  dataBox3,
  titleBox1,
  titleBox2,
  titleBox3,
  titleTooltip
}) => {
  const ref = useRef();

  const [openTooltip, setOpenTooltip] = useState(false);

  useOnClickOutside(ref, () => {
    if (openTooltip) {
      setOpenTooltip(false);
    }
  });
  return (
    <ViewClassified>
      <ViewBox>
        <span className="title">{titleBox1}</span>
        <span className="content">{dataBox1}</span>
      </ViewBox>

      <ViewBox>
        <span className="title">{titleBox2}</span>
        <span className="content">{dataBox2}</span>
      </ViewBox>

      <ViewBox className="last_child">
        <ButtonTooltip>
          <span className="title">{titleBox3}</span>
          <div
            className="image"
            onClick={() => setOpenTooltip(!openTooltip)}
            ref={ref}
          >
            <img src="/icons/tooltip-button.svg" alt="" />

            {openTooltip && (
              <TooltipWrapper>
                <TooltipContent>
                  <span>{titleTooltip}</span>
                </TooltipContent>
              </TooltipWrapper>
            )}
          </div>
        </ButtonTooltip>
        <span className="content">{dataBox3}%</span>
      </ViewBox>
    </ViewClassified>
  );
};

export default ViewBoxClassified;
