import { Container } from '@/components/common';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { numberWithDots } from '@/utils/common';
import Image from 'next/image';
import Link from 'next/link';
import { styled } from 'styled-components';

export const RecruiterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 auto;
  position: relative;
  background-color: #ffffff;

  ${device.up.lg`
    max-width: 100vw;
  `};

  ${device.down.lg`
    padding: 0 16px;
    border-radius: 0;
  `}
`;

export const RecrutierListWrapper = styled.div`
  margin: 40px 0;
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${device.down.md`
    margin: 24px 0;
  `}
`;

export const Divider = styled.div`
  height: 1px;
  background-color: #ecedef;
`;

export const RecruiterTitle = styled.div`
  .title {
    font-size: 32px;
    font-weight: 700;
    line-height: 37px;
    text-align: left;
    color: #043c9a;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
    `}
  }
`;

export const RecruiterList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 170px));

  gap: 24px;
  width: 100%;

  ${device.up.lg`
    grid-auto-flow: column;
  `}
`;

export const SliderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  border-radius: 16px;
  height: unset;

  .slick-list {
    margin: 0;
  }

  .slick-track {
    display: flex;
    gap: 16px;

    &::before,
    &::after {
      display: none;
    }
  }
`;

const RecruiterItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  height: 198px;
  padding: 16px;
  border: 1px solid #ecedef;
  border-radius: 8px;
  align-items: center;
  position: relative;

  background: url('/images/bg-org-card.png') center center no-repeat;
  background-size: cover;

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 1;
  }

  ${device.down.lg`
    width: 140px;
    height: 172px;
  `}
`;

const Avatar = styled.div`
  position: relative;
  width: 80px;
  height: 80px;

  ${device.down.md`
    width: 60px;
    height: 60px;
  `}
`;

const RecruiterName = styled.span`
  font-size: 12px;
  line-height: 18px;
`;

const RecruiterItemName = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  align-items: center;
`;

const RecruiterItemJobs = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const RecruiterItem = item => (
  <RecruiterItemWrapper>
    <RecruiterItemName>
      <Avatar>
        <Image
          src={item.avatar || '/icons/default-logo-org.svg'}
          layout="fill"
          alt="avatar"
          quality={100}
        />
      </Avatar>

      <RecruiterName>{item.name}</RecruiterName>
    </RecruiterItemName>

    <RecruiterItemJobs>
      <Link href={`${Resources.pages.recruiters}/${item.id}`}>
        <RecruiterName>
          {numberWithDots(item.total_job)} công việc
        </RecruiterName>
      </Link>
      <Image
        src="/icons/16/chevron-right.svg"
        width={16}
        height={16}
        alt="avatar"
      />
    </RecruiterItemJobs>
  </RecruiterItemWrapper>
);
