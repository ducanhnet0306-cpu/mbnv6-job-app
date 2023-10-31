import { device, size } from 'styles/break-points';
import styled, { css } from 'styled-components';
import { Fragment, createRef, useEffect, useState } from 'react';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';

export const HomeSearchWrapper = styled.div`
  display: flex;
  height: 450px;
  background: url(${props => props.cover}) no-repeat;
  background-size: 100%;

  @media only screen and (max-width: 1075px) and (min-width: 991px) {
    height: 250px;
  }

  @media only screen and (max-width: 1280px) and (min-width: 1076px) {
    height: 280px;
  }

  @media only screen and (max-width: 1440px) and (min-width: 1281px) {
    height: 320px;
  }

  @media only screen and (max-width: 1650px) and (min-width: 1441px) {
    height: 360px;
  }

  @media only screen and (max-width: 1881px) and (min-width: 1651px) {
    height: 420px;
  }

  @media only screen and (max-width: 2200px) and (min-width: 1881px) {
    height: 500px;
  }

  @media only screen and (max-width: 2560px) and (min-width: 2201px) {
    height: 585px;
  }

  @media (max-width: ${size.lg}px) {
    height: 380px;
    background-image: url(${props => props.coverMobile});

    @media only screen and (max-width: 400px) and (min-width: 380px) {
      height: 400px;
    }

    @media only screen and (max-width: 450px) and (min-width: 401px) {
      height: 460px;
    }

    @media only screen and (max-width: 500px) and (min-width: 451px) {
      height: 510px;
    }
  }
`;

export const HomeSearchContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 54px auto auto;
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

export const InputWrapper = styled.div`
  position: relative;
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
        <img src="/icons/search-location.svg" width={24} height={24} />
        <Input
          pointer
          readOnly
          onChange={() => void 0}
          value={valueInput || ''}
        />
        <img src="/icons/chevron-down.svg" width={24} height={24} />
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
                  <img src="/icons/arrow-left.svg" width={24} height={24} />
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
                        />
                      ) : (
                        <img
                          src="/icons/arrow-right.svg"
                          width={24}
                          height={24}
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
  margin-left: 4px;
  ${props => props.pointer && 'cursor: pointer'}
`;
