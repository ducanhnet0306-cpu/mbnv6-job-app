import styled from 'styled-components';
import DisplayDropdown from '../common/display-dropdown';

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

const ServiceContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;

  > .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;

const DisplayServiceTitle = styled.div`
  width: 138px;
`;

export const DisplayServiceItem = ({ service }) => {
  return (
    <ServiceItemWrapper>
      <DisplayServiceTitle>Hiển thị tin</DisplayServiceTitle>
      <ServiceContent>
        <div>
          <DisplayDropdown />
        </div>
      </ServiceContent>
    </ServiceItemWrapper>
  );
};
