import { device, size } from 'styles/break-points';
import styled from 'styled-components';

export const HomeSearchWrapper = styled.div`
  position: relative;
`;

export const BackgroundCover = styled.div`
  min-height: 460px;
  background: url('/images/home-search/bg-1920.png') no-repeat center;
  background-size: cover;
  position: relative;
  z-index: 1;

  @media (max-width: 1549px) {
    background-image: url('/images/home-search/bg-1366.png');
  }

  @media (max-width: ${size.lg}px) {
    background-image: url('/images/home-search/bg-768.png');
  }

  @media (max-width: ${size.sm}px) {
    min-height: 178px;
    background-image: url('/images/home-search/bg-500.png');
  }

  @media (max-width: 400px) {
    background-image: url('/images/home-search/bg-400.png');
  }
`;

export const HomeSearchContent = styled.div`
  position: absolute;
  margin-top: 183px;
  inset: 0;
  width: 752px;
  left: 50%;
  transform: translateX(-50%);

  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 6;

  @media (max-width: ${size.lg}px) {
    position: relative;
    margin-top: -22px;
    width: 100%;

    left: 0;
    transform: translateX(0);

    gap: 24px;
    background-color: #ffffff;
    padding: 24px 12px;
    border-top-left-radius: 24px;
    border-top-right-radius: 24px;
  }
`;

export const FilterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  background: #ffffffcc;
  padding: 16px;
  border-radius: 8px;

  ${device.down.lg`
    padding: 0;
    background: #fff;
  `}
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 5px 16px;
  width: 340px;
  height: 48px;
  border: solid 1px #084ab9;
  border-radius: 8px;
  background-color: #ffffff;

  ${device.down.lg`
    height: 40px;
    width: 100%;
  `}
`;

export const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  color: #fff;
  background-color: var(--default);
  border-radius: 8px;
  max-width: 340px;
  white-space: nowrap;

  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;

  &:disabled {
    opacity: 0.7;
  }

  ${device.down.md`
    max-width: 100%;
  `}
`;

export const DropdownSearch = styled.div`
  width: 100%;
  background-color: white;
  top: 50px;
  left: 0;
  position: absolute;
  padding: 5px 16px;
  border-radius: 8px;
  border: 1px solid;
  z-index: 100;
`;

export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 100%;
  font-size: 14px;
  line-height: 21px;
  ${props => props.pointer && 'cursor: pointer'}
`;

export const TitleHome = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 16px;
  color: #ffffff;

  .title {
    font-size: 32px;
    font-weight: 700;
    line-height: 48px;

    ${device.down.md`
      font-size: 20px;
      line-height: 30px;
    `}
  }

  .sub-title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;

    ${device.down.md`
      font-size: 16px;
      line-height: 24px;
    `}
  }

  ${device.down.lg`
    color: #000;
    margin: 0;
  `}
`;

export const ComboInput = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const Popular = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  span {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #084ab9;
  }
`;

export const PopularWrapper = styled.div`
  .slick-track {
    display: flex;

    ${device.down.md`
      margin-left: 2px;
    `}

    >div:not(:first-child) {
      margin-left: 12px;
    }
  }
`;

export const ItemPopularWrapper = styled.span`
  display: flex !important;
  gap: 3px;
  align-items: center;
  width: fit-content !important;
  cursor: pointer;
`;

export const ItemPopular = styled.div`
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  color: #000000;
  width: max-content;
  height: 20px;

  ${device.up.lg`
    &:hover {
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }
  `}
`;
