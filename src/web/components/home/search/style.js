import { device, size } from 'styles/break-points';
import styled from 'styled-components';

export const HomeSearchWrapper = styled.div`
  display: flex;
  min-height: 460px;
  background: url('/images/bg-search-desktop-1920.png') no-repeat center;
  background-size: cover;
  position: relative;

  @media (max-width: 400px) {
    min-height: 178px;
    background: url('/images/bg-search-mobile-400.png') no-repeat center;
    background-size: cover;
  }

  @media (max-width: 500px) and (min-width: 401px) {
    min-height: 178px;
    background: url('/images/bg-search-mobile-500.png') no-repeat center;
    background-size: cover;
  }

  @media (max-width: 768px) and (min-width: 701px) {
    min-height: 460px;
    background: url('/images/bg-search-desktop-768.png') no-repeat center;
    background-size: cover;
  }

  @media (max-width: 1549px) and (min-width: 769px) {
    min-height: 460px;
    background: url(${props => props.cover}) no-repeat center;
    background-size: cover;
  }

  @media (max-width: 1920px) and (min-width: 1550px) {
    min-height: 460px;
    background: url('/images/bg-search-desktop-1920.png') no-repeat center;
    background-size: cover;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0px;
    z-index: 1;
    cursor: pointer;
  }
`;

export const HomeSearchContent = styled.div`
  position: absolute;
  left: 50%;
  top: 35%;
  transform: translate(-50%, -35%);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  z-index: 6;

  ${device.down.lg`
    position: relative;
    left: unset;
    transform: unset;
    width: 100vw;
    margin: -22px 0 0;
    background-color: #ffffff;
    padding: 24px 12px;
    border-top-left-radius: 24px;
    border-top-right-radius: 24px;
  `}
`;

export const FilterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  background: #ffffffcc;
  padding: 16px;
  border-radius: 8px;
  max-width: 752px;

  ${device.down.md`
    padding: 0;
  `}
`;

export const Sologan = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  color: #ffffff;

  .slogan {
    font-weight: 700;
    text-decoration: underline;
    color: #ffffff;
  }

  ${device.down.lg`
    .only-pc {
      display: none;
    }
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
  display: flex;
  gap: 12px;

  .slick-track {
    display: flex;
    gap: 12px;

    ${device.down.md`
      margin-left: 2px;
    `}
  }
`;

export const ItemPopularWrapper = styled.div`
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
