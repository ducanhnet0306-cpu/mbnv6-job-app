import React from 'react';
import { Resources } from '@/resources';
import styled from 'styled-components';
import { device } from '@/styles/break-points';

const BoxDescriptionPromotion = styled.div`
  display: flex;
  position: relative;
  border-radius: 8px;
  border: 1px solid #dddde3;
  background: #fff8ec;
  display: flex;
  justify-content: space-between;
  padding: 24px;
  width: 100%;
  ${device.down.lg`
    flex-direction: column;
    padding: 8px 12px;
   
  `};
  ${props =>
    props.isEmpty &&
    `
     width: 97%;
     margin: 16px;
    ${device.down.lg`
      margin: auto 12px;
      flex-direction: column;
      padding: 8px 12px;
      margin: 16px;
      width: 95%;
    `};
  `}

  .content {
    font-size: 16px;
    font-weight: 400;
    line-height: 21px;
    ${device.down.lg`
      font-size: 12px;
   `};
  }
  .link-deposit {
    color: #084ab9;
    flex-basis: 118px;
    ${device.down.lg`
      padding-top: 4px;
      flex-basis: auto;
   `};
    display: flex;
    align-items: center;
    cursor: pointer;
    > a {
      font-size: 14px;
      color: #0671ca;
      font-weight: 700;
      ${device.down.md`
         font-size: 12px;
     `};
    }

    img {
      width: 20px;
      height: 20px;
      ${device.down.lg`
          width:16px;
          height:16px;
   `};
    }
  }
`;

const ButtonClose = styled.span`
  position: absolute;
  width: 20px;
  height: 20px;
  margin: 0;
  background: url('/icons/20/x-circle.svg') no-repeat;
  border: none;
  right: -6px;
  top: -7px;
  cursor: pointer;
`;

const BoxDeposit = ({ setShowBoxPromotion, isEmptyClassifieds = false }) => {
  return (
    <BoxDescriptionPromotion isEmpty={isEmptyClassifieds}>
      <ButtonClose onClick={() => setShowBoxPromotion(false)} />
      <span className="content">
        <b>Tặng bạn mới 50% giá trị nạp </b>(tối đa 50.000đ) cho lần nạp đầu
        tiên từ 50.000đ.
      </span>
      <span className="link-deposit">
        <a href={Resources.mbnPages.deposit()} target="_blank">
          Nạp tiền ngay
        </a>
        <img src="/icons/quick-view-blue.svg" alt="" />
      </span>
    </BoxDescriptionPromotion>
  );
};

export default BoxDeposit;
