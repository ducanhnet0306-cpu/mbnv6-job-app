import styled from 'styled-components';
import DisplayDropdown from '../common/display-dropdown';
import { toVND } from '@/utils/common';

export const CartWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const EmptyCart = styled.div`
  padding: 24px 16px;
  display: flex;
  justify-content: center;

  > .content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
    min-height: 419px;
    width: 312px;

    > img {
      width: 207px;
      height: 207px;
    }

    > p {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      text-align: center;
      color: #000;
    }
  }
`;

export const ServiceWrapper = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

const ServiceItemWrapper = styled.div`
  display: flex;
  gap: 12px;
  padding: 8px 0;
`;

const ServiceCover = styled.img`
  width: 138px;
  height: 88px;
`;

const RemoveIcon = styled.button.attrs({ type: 'button' })`
  position: absolute;
  right: 0;
  top: 0;
  width: 20px;
  height: 20px;
  background: url('/icons/buy-service/close-icon.svg');
`;

const ServiceContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;

  > .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }

  > .price {
    display: flex;
    gap: 4px;
    align-items: center;

    > .final-price {
      font-size: 15px;
      font-weight: 700;
      line-height: 22.5px;
      color: #000;
    }

    > .original-price {
      font-size: 12px;
      font-weight: 400;
      line-height: 12px;
      color: #808089;
      text-decoration: line-through;
    }
  }
`;

const ServiceDropdown = styled.div`
  border-radius: 4px;
  border: solid 1px #dadcdf;
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: 0 2px 0 6px;
  width: 98px;

  > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #212325;
  }

  > img {
    width: 16px;
    height: 16px;
  }
`;

const CustomDropdown = ({ value, onClick }) => (
  <ServiceDropdown onClick={onClick}>
    <span>{value}</span>
    <img alt="arrow-down" src="/icons/16/arrow-down.svg" />
  </ServiceDropdown>
);

const DisplayServiceTitle = styled.div`
  width: 138px;
`;

export const DisplayServiceItem = ({ price, serviceSetting, onRemove }) => {
  return (
    <ServiceItemWrapper>
      <DisplayServiceTitle>Hiển thị tin</DisplayServiceTitle>
      <ServiceContent>
        <RemoveIcon onClick={() => onRemove(price)} />

        <DisplayDropdown
          style={{ width: '98px', height: '24px' }}
          options={serviceSetting.prices}
          value={price}
          customDropdown={<CustomDropdown value={`${price.quantity} ngày`} />}
        />

        <div className="price">
          <span className="final-price">
            {toVND(price.final_amount * price.quantity)}
          </span>
          <span className="original-price">
            {toVND(price.amount * price.quantity)}
          </span>
        </div>
      </ServiceContent>
    </ServiceItemWrapper>
  );
};

/** addons, candidate. */
export const OtherService = ({
  price,
  services,
  onRemove,
  onOpenServiceDetail
}) => {
  const service = services.find(item => item.id === price.service_id);

  if (!service) {
    return null;
  }

  return (
    <ServiceItemWrapper>
      <ServiceCover src={service.image} alt={service.name} />

      <ServiceContent>
        <RemoveIcon onClick={() => onRemove(price)} />

        <div className="title">{service.name}</div>

        <CustomDropdown
          value={`${price.quantity} ngày`}
          onClick={() => onOpenServiceDetail(price.service_id)}
        />

        <div className="price">
          <span className="final-price">
            {toVND(price.final_amount * price.quantity)}
          </span>
          <span className="original-price">
            {toVND(price.amount * price.quantity)}
          </span>
        </div>
      </ServiceContent>
    </ServiceItemWrapper>
  );
};
