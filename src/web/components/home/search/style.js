import { device, size } from "styles/break-points";
import BackgroundImageStatic from "../../common/background-image";
import styled from "styled-components";

export const HomeSearchWrapper = styled.div`
  display: flex;
  height: 320px;
  background-image: url(${props => props.cover});

  @media (max-width: ${size.lg}px) {
    height: 295px;
    background-image: url(${props => props.coverMobile});
  }
`;

export const HomeSearchContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: auto;
  padding: 8px;
  border-radius: 8px;
  background-color: rgba(1, 2, 3, 0.4);
`;

export const FilterWrapper = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.lg`
    flex-direction: column;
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

const InputWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 5px 16px;
  width: 340px;
  height: 48px;
  border: solid 1px #000000;
  border-radius: 8px;
  background-color: #ffffff;

  ${device.down.lg`
    height: 40px;
    width: 320px;
  `}
`;

const StyledInput = styled.input`
  width: 100%;
  font-size: 16px;
  color: #b1b3b5;

  &::placeholder {
    color: #b1b3b5;
  }
`;

export const Input = ({ placeholder, value, onChange, icon }) => {
  return (
    <InputWrapper>
      {icon}

      <StyledInput
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </InputWrapper>
  );
};

const StyledSelect = styled.select`
  width: 100%;
  font-size: 14px;
  color: #000000;
  line-height: 21px;
`;

export const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  color: #fff;
  background-color: var(--default);
  border-radius: 8px;

  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;
`;

export const Location = () => {
  return (
    <InputWrapper>
      <BackgroundImageStatic
        className="search-icon"
        widthSize="24px"
        heightSize="24px"
        position="-18px -69px"
      />
      <StyledSelect>
        <option>Toàn quốc</option>
      </StyledSelect>
      <BackgroundImageStatic
        className="search-icon"
        widthSize="24px"
        heightSize="24px"
        position="-18px -17px"
      />
    </InputWrapper>
  );
};
