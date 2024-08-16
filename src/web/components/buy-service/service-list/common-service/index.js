import Image from 'next/image';
import React from 'react';
import { UnitPrice } from '../display-service/style';
import { Button, ButtonVariant } from '@/components/common/form';
import {
  PriceWrapper,
  ServiceItemAction,
  ServiceItemContent,
  ServiceItemInfo,
  ServiceItemWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { useAppContext } from '@/context';

const ServiceItem = ({ items, onShowDetail, title }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  console.log('items', items);

  return (
    <ServiceItemWrapper>
      <span className="title">{title}</span>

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
                <UnitPrice>
                  {numberWithDots(item.price.amount)}/<span>ngày</span>
                </UnitPrice>
                <span>{numberWithDots(item.price.final_amount)}/ngày</span>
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
