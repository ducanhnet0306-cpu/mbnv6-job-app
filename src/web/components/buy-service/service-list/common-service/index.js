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

const ServiceItem = ({ items, type, onShowDetail, title }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <ServiceItemWrapper>
      <span className="title">{title}</span>

      {items.map(item => (
        <ServiceItemContent key={item.id}>
          <div className="image">
            <Image src={item.img} alt="" fill />
          </div>

          <ServiceItemInfo>
            <div className="info">
              <span className="info-title">{item.title}</span>
              <span className="info-content">{item.desc}</span>
            </div>

            <ServiceItemAction>
              <PriceWrapper>
                <UnitPrice>
                  {numberWithDots(item.discountPrice)}/<span>ngày</span>
                </UnitPrice>
                <span>{numberWithDots(item.price)}/ngày</span>
              </PriceWrapper>

              <Button
                variant={ButtonVariant.outline}
                onClick={() => onShowDetail(type)}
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
