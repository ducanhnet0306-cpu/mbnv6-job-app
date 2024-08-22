import Image from 'next/image';
import React from 'react';
import { UnitPrice } from '../display-service/style';
import { Button, ButtonVariant } from '@/components/common/form';
import {
  PriceWrapper,
  ServiceItemAction,
  ServiceItemContent,
  ServiceItemInfo,
  ServiceItemTitle,
  ServiceItemWrapper
} from './style';

const ServiceItem = ({
  items,
  onShowDetail,
  title,
  subTitle,
  showRedirect
}) => {
  return (
    <ServiceItemWrapper>
      <ServiceItemTitle>
        <span className="title">{title}</span>
        {subTitle && (
          <span className="sub-title">
            {subTitle} {showRedirect && showRedirect}
          </span>
        )}
      </ServiceItemTitle>

      {items?.map(item => (
        <ServiceItemContent key={item.service_id}>
          <div className="image">
            <Image src={item.image} alt="" fill />
          </div>

          <ServiceItemInfo>
            <div className="info">
              <span className="info-title">{item.name}</span>
              <span className="info-content">{item.description}</span>
            </div>

            <ServiceItemAction>
              <PriceWrapper>
                <UnitPrice>{item.amount}</UnitPrice>
                {item.display_amount && <span>{item.display_amount}</span>}
              </PriceWrapper>

              <Button
                variant={ButtonVariant.outline}
                onClick={() => onShowDetail(item.service_id)}
                style={{
                  width: '120px',
                  padding: '8px 12px',
                  fontSize: '14px'
                }}
              >
                Thêm vào giỏ
              </Button>
            </ServiceItemAction>
          </ServiceItemInfo>
        </ServiceItemContent>
      ))}
    </ServiceItemWrapper>
  );
};

export default ServiceItem;
