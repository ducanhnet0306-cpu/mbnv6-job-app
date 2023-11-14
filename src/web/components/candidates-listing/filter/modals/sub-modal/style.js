import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import { device } from '@/styles/break-points';
import { removeAccents } from '@/utils/common';
import queryString from 'query-string';
import { Fragment, useEffect, useState } from 'react';
import styled from 'styled-components';

const ModalContent = styled.div`
  position: relative;
  margin-right: 5px;
  height: 620px;

  ${device.down.md`
    max-height: 70vh;
  `}
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 16px;
`;

const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 48px;
  outline: none;
  padding-left: 50px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  font-size: 14px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  padding-right: 30px;
  margin-bottom: 10px;
  line-height: 21px;
`;

const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 29px;
  left: 36px;
  cursor: pointer;
`;

const City = styled.div`
  margin: 16px;
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
  cursor: pointer;

  &.active {
    color: #084ab9;
  }
`;

const Content = styled.div`
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;

  &.active {
    color: #084ab9;
  }
`;

const ImageWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  cursor: pointer;
  height: 40px;
  min-height: 40px;
`;

const ImageTickBlue = styled.div`
  &.active {
    background: url('/icons/tick-blue.svg') center center no-repeat;

    width: 20px;
    height: 20px;
  }
`;

export const ModalCities = props => {
  const {
    isActive,
    setActive,
    cities,
    params,
    setValueCity,
    setDistricts,
    citiesConfig,
    setValueDistrict,
    setValue,
    watch
  } = props;

  const [listing, setListing] = useState(cities);

  useEffect(() => {
    if (cities) {
      setListing(cities);
    }
  }, [cities]);

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listing = cities.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListing(listing);
  };

  const handleClick = item => {
    if (item.id == 0) {
      setValueCity('');
    } else {
      setValueCity(item.name);
    }

    const districts = [{ id: 0, name: 'Tất cả quận/ huyện' }];
    const districtIds = citiesConfig[item.id]?.childs || [];
    districtIds.forEach(districtId => {
      districts.push(citiesConfig[districtId]);
    });
    setDistricts(districts);
    setValueDistrict('');
    setValue('city_id', item.id);
    setValue('district_id', 0);
    setActive(false);
  };

  return (
    <>
      <ModalHeader
        label="Tỉnh/thành"
        isAll={true}
        onClose={() => setActive(false)}
      />

      <ModalContent className="mb-scroll-y">
        <InputWrapper>
          <ButtonSearch type="button" />
          <Input placeholder={`Tìm tỉnh thành`} onChange={search} />
        </InputWrapper>

        {listing?.map(item => (
          <Fragment key={item.id}>
            <ImageWrapper onClick={() => handleClick(item)}>
              <Content className={watch('city_id') == item.id && 'active'}>
                {item.name}
              </Content>

              <ImageTickBlue
                className={watch('city_id') == item.id && 'active'}
              />
            </ImageWrapper>

            <LineHR />
          </Fragment>
        ))}
      </ModalContent>
    </>
  );
};

export const ModalDistricts = props => {
  const {
    isActive,
    setActive,
    districts,
    setValueDistrict,
    setValue,
    params,
    watch,
    citiesConfig
  } = props;

  const [listing, setListing] = useState(districts);

  useEffect(() => {
    if (districts) {
      setListing(districts);
    }
  }, [districts]);

  useEffect(() => {
    const { city_id } = queryString.parse(location.hash, {
      parseNumbers: true
    });
    if (city_id) {
      const districts = [{ id: 0, name: 'Tất cả quận/ huyện' }];
      const districtIds = citiesConfig[city_id]?.childs || [];
      districtIds.forEach(districtId => {
        districts.push(citiesConfig[districtId]);
      });

      setListing(districts);
    }
  }, []);

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let listing = districts.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListing(listing);
  };

  const handleClick = item => {
    if (item.id == 0) {
      setValueDistrict('');
    } else {
      setValueDistrict(item.name);
    }
    setValue('district_id', item.id);
    setActive(false);
  };

  return (
    <>
      <ModalHeader
        label="Quận/huyện"
        isAll={true}
        onClose={() => setActive(false)}
      />

      <ModalContent className="mb-scroll-y">
        <InputWrapper>
          <ButtonSearch type="button" />
          <Input placeholder={`Tìm quận huyện`} onChange={search} />
        </InputWrapper>

        {listing?.map(item => (
          <Fragment key={item.id}>
            <ImageWrapper onClick={() => handleClick(item)}>
              <Content className={watch('district_id') == item.id && 'active'}>
                {item.name}
              </Content>

              <ImageTickBlue
                className={watch('district_id') == item.id && 'active'}
              />
            </ImageWrapper>

            <LineHR />
          </Fragment>
        ))}
      </ModalContent>
    </>
  );
};
