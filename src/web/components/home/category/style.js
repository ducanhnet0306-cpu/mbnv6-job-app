import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

export const CategoryWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 16px 24px 40px 24px;
  background-color: #fff;
  border-radius: 16px;

  ${device.down.lg`
    padding: 24px 16px;
    gap: 8px;
    justify-content: space-around;
    border-radius: 0;
  `}
`;

export const CardCategory = styled.div`
  width: 33%;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
  border-radius: 12px;
  position: relative;
  border: 1px solid #dadcdf;
  transition: all 0.25s ease-out;

  ${device.down.md`
    width: 100%;
  `}
  ${device.up.lg`
   &:hover {
        box-shadow: 0px 6px 6px 0px #00537d1a;
      }
  `}
`;

export const CategoryTitle = styled.h3`
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
  color: #000000;

  ${device.down.md`
    font-size: 20px;
    line-height: 30px
  `}
`;

export const CategoryContent = styled.div`
  display: flex;
  gap: 16px;
  justify-content: space-between;
  width: 100%;

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const CardCategoryImage = styled.div`
  width: 100%;
  height: 120px;

  img {
    width: 100%;
    height: 100%;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
  }
`;

export const CardCategoryContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 16px 16px 16px;
  gap: 4px;

  .title {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  .sub-title {
    font-size: 14px;
    line-height: 21px;
  }
`;
