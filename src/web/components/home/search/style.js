import { device, size } from 'styles/break-points';
import styled, { css } from 'styled-components';
import { Fragment, createRef, useEffect, useState } from 'react';
import { LineHR } from '@/components/common';

export const HomeSearchWrapper = styled.div`
  display: flex;
  height: 460px;
  background: url(${props => props.cover}) center no-repeat;
  background-size: cover;
  position: relative;

  @media (max-width: ${size.md}px) {
    height: 178px;
    background-image: url(${props => props.coverMobile});
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0px;
    z-index: 1;
    cursor: pointer;
    background: linear-gradient(0deg, #64646d, #64646d),
      linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2));
    opacity: 0.3;
  }
`;

export const HomeSearchContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 183px auto auto;
  padding: 8px;
  z-index: 6;

  ${device.down.md`
    margin: -22px auto auto;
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

  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;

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

const DropdownLocation = styled.div`
  width: 100%;
  position: absolute;
  background-color: white;
  top: 56px;
  left: 0;
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #00000033;
  padding: 16px 8px 16px 0px;
  z-index: 100;

  ${device.down.lg`
    top: 46px;
  `}
`;

const TitleDropdownLocation = styled.h2`
  font-weight: 600;
`;

const LocationItems = styled.div`
  width: 100%;
  max-height: 435px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  gap: 6px;
  padding-right: 8px;

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: #dadcdf;
    border-left: 2px solid white;
    border-right: 2px solid white;
  }

  &::-webkit-scrollbar-thumb {
    background: #b1b3b5;
    border-radius: 8px;
    background-clip: padding-box;
  }
`;

const LocationItem = styled.div`
  width: 100%;
  height: 48px;
  border-bottom: 1px solid #dddde3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.25s linear;

  :hover {
    color: #003a9b;
  }

  color: ${props => (props.active ? '#003A9B' : '#000')};
`;

const DistrictsItem = styled.div`
  width: 100%;
  height: 48px;
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.25s linear;

  &:hover {
    color: #003a9b;
  }

  ${({ active }) =>
    active
      ? css`
          color: #003a9b;
        `
      : css`
          color: black;
        `}
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0px 12px 16px;
`;

const pointerCss = css`
  cursor: pointer;
`;

const IconBack = styled.div`
  width: 20px;
  height: 20px;
  background-color: white;
  text-align: center;
  transition: all 0.2s;

  ${props => props.pointer && pointerCss}
`;

const InputLocationWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  gap: 8px;
`;

let city = [];

export const Location = props => {
  const { citiesConfig, setDistrictId, setCityId } = props;

  const [checkDropdown, setCheckDropdown] = useState(false);
  const [cities, setCities] = useState([]);
  const [districtOptions, setDistrictOptions] = useState();
  const [valueInput, setValueInput] = useState();
  const [expand, setExpand] = useState(null);
  const [active, setActive] = useState(0);
  const [activeDistrict, setActiveDistrict] = useState(0);
  const [openDistrict, setOpenDistrict] = useState(false);
  const [cityName, setCityName] = useState('');
  const [districtName, setDistrictName] = useState('');

  const ref = createRef(null);

  //** Effect */
  useEffect(() => {
    if (citiesConfig) {
      city = [{ id: 0, name: 'Toàn quốc' }];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        city.push(citiesConfig[cityId]);
      });
      setCities(city);
      setValueInput(city[0].name);
    }
  }, [citiesConfig]);

  useEffect(() => {
    if (checkDropdown) {
      ref.current.focus();
    }
  }, [checkDropdown]);

  /** Function */
  const handleFocus = () => {
    setCheckDropdown(true);

    if (!districtName || !activeDistrict) {
      setExpand(null);
    }
  };

  const handleClickDistrict = (district, index) => {
    setCheckDropdown(false);
    setValueInput(district.name);
    setDistrictName(district.name);
    setActiveDistrict(index);
    setDistrictId(district.id);

    if (index == 0) {
      setValueInput(cityName);
    }
  };

  const handleClickCity = (city, v) => {
    const districts = [{ id: 0, name: 'Tất cả quận/ huyện' }];
    const districtIds = citiesConfig[city.id]?.childs || [];
    districtIds.forEach(districtId => {
      districts.push(citiesConfig[districtId]);
    });

    setDistrictOptions(districts);
    setValueInput(city.name);
    setCityName(city.name);
    setCityId(city.id);

    if (expand === v) {
      setExpand(null);
      setActive(null);
    } else {
      setExpand(v);
      setActive(v);
    }

    if (v == 0) {
      setExpand(null);
      setActive(0);
      setActiveDistrict(0);
    }

    if (cityName != city.name) {
      setActiveDistrict(0);
    }

    setOpenDistrict(true);
  };

  const handleBlur = () => {
    setCheckDropdown(false);
    setExpand(null);
  };

  const handleBack = () => {
    setExpand(null);
    setOpenDistrict(false);
  };

  return (
    <>
      <InputLocationWrapper onFocus={handleFocus} tabIndex={1}>
        <img
          src="/icons/search-location-blue.svg"
          width={20}
          height={20}
          alt="search-location-blue"
        />
        <Input
          pointer
          readOnly
          onChange={() => void 0}
          value={valueInput || ''}
        />
        <img src="/icons/chevron-down.svg" width={24} height={24} alt="" />
      </InputLocationWrapper>

      {checkDropdown && (
        <>
          <DropdownLocation
            tabIndex={1}
            ref={ref}
            onFocus={() => {}}
            onBlur={handleBlur}
          >
            <Title>
              {expand !== null ? (
                <IconBack pointer={true} onClick={handleBack}>
                  <img
                    src="/icons/arrow-left.svg"
                    width={24}
                    height={24}
                    alt=""
                  />
                </IconBack>
              ) : (
                <IconBack />
              )}

              <TitleDropdownLocation>Chọn khu vực</TitleDropdownLocation>
              <div></div>
            </Title>

            {openDistrict && expand != null ? (
              <LocationItems>
                {expand == active && (
                  <>
                    {districtOptions &&
                      districtOptions.map((district, index) => (
                        <Fragment key={district.id}>
                          <DistrictsItem
                            key={district.id}
                            onClick={() => handleClickDistrict(district, index)}
                            active={activeDistrict == index ? true : false}
                          >
                            {district.name}
                            {activeDistrict == index && (
                              <img
                                src="/icons/tick-blue.svg"
                                width={16}
                                height={11}
                                alt=""
                              />
                            )}
                          </DistrictsItem>
                          <LineHR />
                        </Fragment>
                      ))}
                  </>
                )}
              </LocationItems>
            ) : (
              <LocationItems>
                {cities.map((item, index) => (
                  <LocationItem
                    key={item.id}
                    onClick={() => handleClickCity(item, index)}
                    active={active == index ? true : false}
                  >
                    <div>{item.name}</div>
                    <div>
                      {active == index ? (
                        <img
                          src="/icons/tick-blue.svg"
                          width={16}
                          height={11}
                          alt=""
                        />
                      ) : (
                        <img
                          src="/icons/arrow-right.svg"
                          width={24}
                          height={24}
                          alt=""
                        />
                      )}
                    </div>
                  </LocationItem>
                ))}
              </LocationItems>
            )}
          </DropdownLocation>
        </>
      )}
    </>
  );
};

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

  ${device.down.md`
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
    margin-left: -12px;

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
