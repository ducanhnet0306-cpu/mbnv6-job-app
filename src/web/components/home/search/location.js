import { Fragment, useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { Input, InputWrapper } from './style';
import { device } from '@/styles/break-points';
import { LineHR } from '@/components/common';
import { useOnClickOutside } from '@/hooks/use-click-outside';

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
  width: 24px;
  height: 24px;
  background-color: white;
  text-align: center;
  transition: all 0.2s;

  ${props => props.pointer && pointerCss}
`;

const InputLocationWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  gap: 8px;
`;

const allCityOption = { id: 0, name: 'Toàn quốc' };
const allDistrictOption = { id: 0, name: 'Tất cả quận/ huyện' };

const DISTRICT_PREFIX = 'district_';
const CITY_PREFIX = 'city_';

export const Location = ({ citiesConfig, value, setValue }) => {
  const [openLocation, setOpenLocation] = useState(false);
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState();
  const [openDistrict, setOpenDistrict] = useState(false);

  const locationRef = useRef(null);
  const cityRef = useRef(null);
  const districtRef = useRef(null);

  useEffect(() => {
    if (citiesConfig) {
      const cities = [allCityOption];
      const cityIds = citiesConfig['0']?.childs || [];
      cityIds.forEach(cityId => {
        cities.push(citiesConfig[cityId]);
      });
      setCities(cities);
    }
  }, [citiesConfig]);

  useEffect(() => {
    if (openLocation && openDistrict) {
      scrollToElement(DISTRICT_PREFIX + value.district_id, districtRef);
    }
  }, [openLocation, openDistrict]);

  useEffect(() => {
    if (openLocation && !openDistrict) {
      scrollToElement(CITY_PREFIX + value.city_id, cityRef);
    }
  }, [openLocation, openDistrict]);

  const scrollToElement = (id, parentRef) => {
    if (parentRef.current) {
      const scrollElement = document.getElementById(id);
      if (scrollElement) {
        const container = parentRef.current;

        const containerRect = container.getBoundingClientRect();
        const scrollElementRect = scrollElement.getBoundingClientRect();

        const relativeTop =
          scrollElementRect.top - containerRect.top + container.scrollTop;

        container.scrollTop =
          relativeTop - containerRect.height / 2 + scrollElementRect.height / 2;
      }
    }
  };

  const handleClickDistrict = district => {
    setOpenLocation(false);
    setValue({ ...value, district_id: district.id });
  };

  const handleClickCity = city => {
    const districts = [allDistrictOption];
    const districtIds = citiesConfig[city.id]?.childs || [];
    districtIds.forEach(districtId => {
      districts.push(citiesConfig[districtId]);
    });

    setValue({ city_id: city.id, district_id: 0 });
    setDistricts(districts);

    if (city.id > 0) {
      setOpenDistrict(true);
    } else {
      setOpenLocation(false);
    }
  };

  const handleBack = () => {
    setOpenDistrict(false);
  };

  useOnClickOutside(locationRef, () => {
    if (openLocation) {
      setOpenLocation(false);
    }
  });

  const getInputValue = () => {
    if (!citiesConfig || Object.keys(citiesConfig).length === 0) {
      return '';
    }

    if (value.city_id === 0) {
      return allCityOption.name;
    }

    if (value.district_id > 0) {
      return citiesConfig[value.district_id]?.name || '';
    }

    if (value.city_id > 0) {
      return citiesConfig[value.city_id]?.name || '';
    }

    return '';
  };

  const onToggleLocation = () => {
    // Check mở Quận/huyện.
    if (!openLocation && value.city_id > 0) {
      setOpenDistrict(true);
    }

    setOpenLocation(!openLocation);
  };

  return (
    <InputWrapper ref={locationRef}>
      <InputLocationWrapper onClick={onToggleLocation}>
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
          value={getInputValue()}
        />
        <img src="/icons/chevron-down.svg" width={24} height={24} alt="" />
      </InputLocationWrapper>

      {openLocation && (
        <DropdownLocation>
          <Title>
            {openDistrict ? (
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
            <IconBack />
          </Title>

          {openDistrict ? (
            <LocationItems ref={districtRef}>
              {districts?.map(district => {
                const isActive = district.id === value.district_id;
                return (
                  <Fragment key={district.id}>
                    <DistrictsItem
                      key={district.id}
                      id={DISTRICT_PREFIX + district.id}
                      onClick={() => handleClickDistrict(district)}
                      active={isActive}
                    >
                      {district.name}
                      {isActive && (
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
                );
              })}
            </LocationItems>
          ) : (
            <LocationItems ref={cityRef}>
              {cities.map(city => {
                const isActive = city.id === value.city_id;
                return (
                  <LocationItem
                    key={city.id}
                    id={CITY_PREFIX + city.id}
                    onClick={() => handleClickCity(city)}
                    active={isActive}
                  >
                    <div>{city.name}</div>
                    <div>
                      {isActive ? (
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
                );
              })}
            </LocationItems>
          )}
        </DropdownLocation>
      )}
    </InputWrapper>
  );
};

Location.defaultProps = {
  value: { district_id: 0, city_id: 0 },
  setValue: () => void 0,
  citiesConfig: {}
};

export default Location;
