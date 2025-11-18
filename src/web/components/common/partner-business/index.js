import { device } from '@/styles/break-points';
import styled from 'styled-components';

const PartnerCard = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: #fff8e7;
  border: 1px solid #fad48d;
  border-radius: 8px;
  gap: 12px;

  .top {
    display: flex;
    flex-direction: row;
    gap: 4px;
    align-items: center;
    .badge {
      color: #f85f18;
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    .title {
      font-weight: 700;
      line-height: 24px;
      font-size: 16px;
    }
    .line {
      width: 0.5px;
      height: 16px;
      background: #64646d;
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
  title: 'Tuyển dụng',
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
        <div className="badge">Đối tác</div>
        <span className="line" />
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
