const { styled } = require("styled-components");

export const FilterWrapper = styled.div`
  display: flex;
  gap: 16px;
  margin: 0 auto;
`;

const FilterMainWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #000000;
  border-radius: 8px;
  background: var(--state-white);
  cursor: pointer;
  height: 40px;
  width: 100px;

  span {
    font-size: 14px;
    line-height: 20px;
  }
`;

const FilterIcon = styled.div`
  background: url("/icons/filter-icon.svg") center center no-repeat;
  width: 20px;
  height: 20px;
`;

const FilterSubWrapper = styled.div`
  width: 280px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #ecedef;
  border-radius: 8px;
  padding: 16px 8px;
  cursor: pointer;
`;

const FilterSubContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    font-size: 14px;
    line-height: 20px;
    color: #64646d;
  }
`;

const LocationIcon = styled.div`
  background: url("/icons/location-icon.svg") center center no-repeat;
  width: 20px;
  height: 20px;
`;

const ArrowDown = styled.div`
  background: url("/icons/chevron-down.svg") center center no-repeat;
  width: 20px;
  height: 20px;
`;

export const FilterContainer = styled.div`
  background-color: var(--state-white);
  padding: 12px 0px 12px 0px;
`;

export const FilterMain = props => {
  const { handleClick } = props;

  return (
    <>
      <FilterMainWrapper onClick={handleClick}>
        <FilterIcon></FilterIcon>
        <span>Bộ lọc</span>
      </FilterMainWrapper>
    </>
  );
};

export const FilterSub = props => {
  const { handleClick, value } = props;

  return (
    <>
      <FilterSubWrapper onClick={handleClick}>
        <FilterSubContent>
          <LocationIcon />
          <span>Đặc điểm: </span>
          {value}
        </FilterSubContent>

        <ArrowDown />
      </FilterSubWrapper>
    </>
  );
};
