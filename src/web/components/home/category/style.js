import styled from "styled-components";

export const CategoryWrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 24px;
  background-color: #fff;
  border-radius: 16px;
`;

export const CardCategory = styled.div`
  width: 303px;
  height: 96px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 32px;
  border-radius: 8px;

  &.job {
    background-color: #ffc5b9;

    .icon {
      background-image: linear-gradient(#e97a7a, #ffc5b900);
    }
  }

  &.candidate {
    background-color: #cee9ff;

    .icon {
      background-image: linear-gradient(#95ccfa, #cee9ff00);
    }
  }

  &.company {
    background-color: #d4fbcb;

    .icon {
      background-image: linear-gradient(#95e484, #d4fbcb00);
    }
  }

  .icon {
    height: 55px;
    flex: 0 0 88px;
    align-self: flex-end;
    border-radius: 20px 20px 0 0;

    img {
      position: relative;
      top: -20px;
      left: 8px;
    }
  }

  span {
    font-weight: 700;
    font-size: 18px;
    line-height: 27px;
    color: #212325;
  }
`;
