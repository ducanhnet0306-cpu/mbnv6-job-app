import styled from 'styled-components';
import { PushServiceItem } from './push-service-item';
import { useState } from 'react';
import { ModalLoader } from '../../loader';
import Image from 'next/image';
import { device } from '@/styles/break-points';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const BodyWrapper = styled(FlexColumn)`
  gap: 16px;
  padding: 24px;
  width: 100%;
  position: relative;

  ${device.down.lg`
    padding: 16px;
  `}
`;

const BannerWrapper = styled(FlexRow)`
  gap: 4px;
  align-items: flex-start;
  position: relative;
  background: url('/images/banner/banner-push.png') center center no-repeat;
  background-size: cover;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;

  .close-button {
    position: absolute;
    top: -10px;
    right: -10px;
    cursor: pointer;
  }
`;

const BannerContent = styled(FlexColumn)`
  gap: 4px;
`;

const BannerTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
`;

const BannerDescription = styled.p`
  font-size: 11px;
  line-height: 17px;
`;

const BannerNotify = styled.p`
  color: #64646d;
  font-size: 11px;
  font-style: italic;
  line-height: 17px;
`;

const BodyPushService = ({
  data = {},
  schedules,
  onSelectService,
  getActiveCheckbox,
  classified,
  quantity,
  onChangeQuantity,
  upTimes,
  setUpTimes,
  dataCalcService,
  showTooltipError,
  setShowTooltipError,
  showTooltipErrorTimer,
  setShowTooltipErrorTimer,
  selectedService
}) => {
  const [showBanner, setShowBanner] = useState(true);
  const onClickBanner = () => {
    window.location.href = 'https://muaban.net/wiki/thay-doi-bang-gia-day-tin';
  };

  const onCloseBanner = e => {
    e.stopPropagation();
    setShowBanner(false);
  };

  if (!Object.keys(data || {}).length > 0) {
    return (
      <BodyWrapper>
        <ModalLoader />
      </BodyWrapper>
    );
  }

  if (Object.keys(data || {}).length > 0 && data.message) {
    return (
      <BodyWrapper style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Image
          src="/images/buy-service/expired-service.png"
          width={250}
          height={250}
          alt=""
          priority={true}
          quality={100}
        />
        <span>{data.message}</span>
      </BodyWrapper>
    );
  }

  return (
    <BodyWrapper>
      {showBanner && (
        <BannerWrapper onClick={onClickBanner}>
          <Image
            src="/icons/20/discount.svg"
            width={20}
            height={20}
            quality={100}
            alt=""
          />
          <BannerContent>
            <BannerTitle>Giảm giá lên đến 30%</BannerTitle>
            <BannerDescription>
              Khi mua từ <b>3 lượt</b> đối với <b>tất cả các dịch vụ đẩy tin</b>
            </BannerDescription>
            <BannerNotify>*Áp dụng riêng cho từng loại khung giờ</BannerNotify>
          </BannerContent>

          <Image
            src="/icons/20/x-circle.svg"
            width={20}
            height={20}
            alt=""
            quality={100}
            className="close-button"
            onClick={onCloseBanner}
          />
        </BannerWrapper>
      )}

      {Object.keys(data).length > 0 &&
        data?.options?.map(item => (
          <PushServiceItem
            key={item?.invoice_type}
            item={item}
            data={data}
            schedules={schedules}
            onSelectService={onSelectService}
            getActiveCheckbox={getActiveCheckbox}
            classified={classified}
            quantity={quantity}
            onChangeQuantity={onChangeQuantity}
            upTimes={upTimes}
            setUpTimes={setUpTimes}
            dataCalcService={dataCalcService}
            showTooltipError={showTooltipError}
            setShowTooltipError={setShowTooltipError}
            showTooltipErrorTimer={showTooltipErrorTimer}
            setShowTooltipErrorTimer={setShowTooltipErrorTimer}
            selectedService={selectedService}
          />
        ))}
    </BodyWrapper>
  );
};

export default BodyPushService;
