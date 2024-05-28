import { LineHR } from '@/components/common';
import { removeAccents } from '@/utils/common';
import queryString from 'query-string';
import { Fragment, useEffect, useState } from 'react';
import { useWatch } from 'react-hook-form';
import styled from 'styled-components';

const ModalContent = styled.div`
  position: relative;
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
  gap: 8px;
  padding: 12px 16px;
  cursor: pointer;
  height: 40px;
  min-height: 40px;

  &.disabled {
    pointer-events: ${props => (props.isAll ? 'none' : 'all')};
  }
`;

const ImageTickBlue = styled.div`
  &.active {
    background: url('/icons/tick-blue.svg') center center no-repeat;

    width: 20px;
    height: 20px;
  }
`;

export const IconActive = styled.div`
  width: 20px;
  height: 20px;
  background: ${props =>
      props.isAll || props.isAllGroup
        ? ` url('/icons/checkbox-icon-active-disable.svg')`
        : props.isActive
        ? `url('/icons/checkbox-icon-active.svg')`
        : `url('/icons/checkbox-icon.svg')`}
    center no-repeat;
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

    const districts = [];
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
      <ModalContent>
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
    citiesConfig,
    control
  } = props;

  const [listing, setListing] = useState(districts);
  const [isShowAll, setIsShowAll] = useState(true);
  const [isAll, setIsAll] = useState(false);

  let formValue = useWatch({ name: 'district_id', control }) || [];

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
      const districts = [];
      const districtIds = citiesConfig[city_id]?.childs || [];
      districtIds.forEach(districtId => {
        districts.push(citiesConfig[districtId]);
      });

      setListing(districts);
    }
  }, []);

  const search = e => {
    if (e.target.value) {
      setIsShowAll(false);
    } else {
      setListing(districts);
      setIsShowAll(true);
      return;
    }

    const keyword = removeAccents(e.target.value);
    let newListing = districts.filter(ele => {
      const name = removeAccents(ele.name);
      return name.includes(keyword);
    });

    setListing(newListing);
  };

  const handleClick = item => {
    if (!Array.isArray(formValue)) {
      formValue = [formValue];
    }
    let newValues = [...formValue];

    if (newValues.includes(item.id)) {
      newValues = newValues.filter(i => i !== item.id);
    } else {
      newValues = [...newValues, item.id];
    }

    setValue('district_id', newValues);
  };

  const onClickAll = () => {
    setIsAll(!isAll);
    setValue('district_id', 0);
  };

  const getIsActiveDistrict = id => {
    if (!Array.isArray(formValue)) {
      formValue = [formValue];
    }

    return formValue.includes(id);
  };

  return (
    <>
      <ModalContent>
        <InputWrapper>
          <ButtonSearch type="button" />
          <Input placeholder={`Nhập để tìm quận huyện`} onChange={search} />
        </InputWrapper>

        {isShowAll && (
          <>
            <ImageWrapper onClick={onClickAll} className={!isAll && 'disabled'}>
              <IconActive isActive={isAll} />
              <Content>Tất cả Quận/Huyện</Content>
            </ImageWrapper>

            <LineHR />
          </>
        )}

        {listing?.map(item => (
          <Fragment key={item.id}>
            <ImageWrapper
              onClick={() => handleClick(item)}
              className={
                getIsActiveDistrict(item.id) ? 'activated' : 'disabled'
              }
              isAll={isAll}
            >
              <IconActive
                isActive={getIsActiveDistrict(item.id)}
                isAll={isAll}
              />

              <Content>{item.name}</Content>
            </ImageWrapper>

            <LineHR />
          </Fragment>
        ))}
      </ModalContent>
    </>
  );
};

export const RadioItemWrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px;
  cursor: pointer;

  .content-all {
    font-size: 14px;
    line-height: 21px;
  }
`;

export const CheckboxItemWrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px;
  cursor: pointer;

  .content-all {
    font-size: 14px;
    line-height: 21px;
  }

  pointer-events: ${props =>
    props.isAll ? 'none' : props.isAllGroup ? 'none' : ''};
`;

export const CheckboxItemAllWrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px;
  background-color: #ecedef;
  cursor: pointer;

  .content-job-all {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  pointer-events: ${props => props.isAll && 'none'};
`;
