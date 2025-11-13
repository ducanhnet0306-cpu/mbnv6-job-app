import { device } from '@/styles/break-points';
import styled from 'styled-components';

const BusinessInfoItem = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  .partner-badge {
    min-width: 72px;
    height: 24px;
    padding: 3px 0px;
    background-color: #f26622;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    border-radius: 5.5px;
    text-align: center;
    cursor: pointer;

    ${device.down.md`
      min-width: 60px;
      padding: 0;
      height: 18px;
    `}
  }

  ${device.down.lg`
     gap: 4px;
 `}
`;

const PartnerCard = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: #fff8e7;
  border: 1px solid #fad48d;
  border-radius: 8px;
  gap: 8px;

  .top {
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: flex-start;

    .title {
      font-weight: 700;
      line-height: 24px;
      font-size: 16px;
    }
  }

  .partner-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    .partner-item {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
    }
  }

  ${device.down.md`
     margin: 0  16px  16px 16px;
  `}
`;

const PartnerBadgeStyle = styled.span`
  min-width: 72px;
  padding: 3px 16px;
  border-radius: 5.5px;
  background: #f26622;
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
  line-height: 18px;

  &.small {
    ${device.down.md`
   width: 57px;
   min-width: 57px;
   padding: 0 8px;
  `}
  }
`;

const BusinessInfoItemNew = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
  .icon-verify {
    margin-bottom: 2px;
    background: url(/icons/16/verify-green.svg) center center no-repeat;
    width: 16px;
    min-width: 16px;
    height: 16px;
  }
  ${device.down.lg`
     gap: 0px;
 `}
`;

const ContentPartnerBadge = styled.div`
  display: flex;
  align-items: center;
  min-width: 52.5px;
  cursor: pointer;
  color: #f85f18;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  ${device.down.md`
      padding: 0;
      height: 18px;
      min-width: 55px;
    `}
  .line {
    position: relative;
    margin-left: 4px;
    width: 0.5px;
    height: 16px;
    background: #64646d;
  }
`;

const PartnerData = {
  title: 'Đối tác tuyển dụng',
  items: [
    {
      id: 1,
      label: 'Doanh nghiệp uy tín'
    },
    {
      id: 2,
      label: 'Cam kết nội dung tuyển dụng thật'
    },
    {
      id: 3,
      label: 'Cam kết phản hồi trong 24h'
    }
  ]
};

export const BusinessPartnerBadge = () => {
  return (
    <ContentPartnerBadge>
      Đối tác <span className="line" />
    </ContentPartnerBadge>
  );
};

export const PartnerBadgeWrapper = ({
  children,
  hidePartnerBadge = false,
  isVerifiedPartner = false,
  orgType = '',
  isListing = false
}) => {
  return (
    <BusinessInfoItemNew>
      {!hidePartnerBadge && isVerifiedPartner && <BusinessPartnerBadge />}
      {children}
      {orgType == 'level3' && !isListing && <span className="icon-verify" />}
    </BusinessInfoItemNew>
  );
};

export const PartnerDescriptionCard = ({ className }) => {
  return (
    <PartnerCard className={className}>
      <div className="top">
        <PartnerBadge />
        <h3 className="title">{PartnerData.title}</h3>
      </div>

      <div className="partner-list">
        {PartnerData.items.map((item, index) => (
          <div className="partner-item" key={item.id || index}>
            <img src="/icons/24/partner-check.svg" alt="icon" />
            <span className="label">{item.label}</span>
          </div>
        ))}
      </div>
    </PartnerCard>
  );
};

export const PartnerBadge = ({ isSmallSize = false }) => {
  return (
    <PartnerBadgeStyle
      className={`partner-badge-label ${isSmallSize ? 'small' : ''}`}
    >
      Đối tác
    </PartnerBadgeStyle>
  );
};
