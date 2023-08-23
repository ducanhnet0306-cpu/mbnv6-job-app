import { device } from '@/styles/break-points';
import Link from 'next/link';
import { styled } from 'styled-components';

export const ListingTagWrapper = styled.div`
  padding: 16px;
  border-radius: 8px 8px 2px 2px;
  background-color: #fff;

  .slick-track {
    gap: 4px;
  }

  ${device.down.lg`
    padding: 8px;
  `}
`;

const ListingTagItemWrapper = styled.span`
  display: block;
  padding: 8px 16px;
  border: solid 1px var(--gray30);
  border-radius: 2px;

  ${props => (props.bgColor ? `background-color: ${props.bgColor}` : '')};

  a {
    font-size: 15px;
    line-height: 22.5px;
    text-align: center;
  }

  ${device.down.lg`
    padding: 20px 15px;
  `}
`;

const bgColors = {
  1: '#FFFCED',
  2: '#ECF6FE',
  3: '#EFFFF4',
  4: '#FFFFFF',
  5: '#F3F0F9'
};

export const ListingTagItem = item => (
  <ListingTagItemWrapper bgColor={bgColors[item.bc]}>
    <Link href={item.url}>{item.name}</Link>
  </ListingTagItemWrapper>
);
