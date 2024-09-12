import styled from 'styled-components';
import Link from 'next/link';
import { device, size } from '@/styles/break-points';
import { numberWithDots } from '@/utils/common';
import { useRouter } from 'next/router';
import { Fragment } from 'react';

export const QuickJobContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  border-radius: 16px;
  padding: 16px 0 64px;
  height: 300px;

  .slick-list {
    margin: 0 16px;
  }

  .slick-track {
    display: flex;
    gap: 8px;

    &::before,
    &::after {
      display: none;
    }
  }

  ${device.down.lg`
    height: unset;
    gap: 8px; 

    .slick-list {
      margin: 0;
    }

    border-radius: 0;
    padding: 16px 12px;
  `}
`;

export const QuickJobTitle = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 0 16px;

  .title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
    `}
  }

  ${device.down.lg`
    padding: 0;
    gap: 8px;
  `}
`;

export const QuickJobSplitLine = styled.div`
  height: 1px;
  background-color: #ecedef;

  ${device.down.lg`
    display: none;
  `}
`;

const JobItemWrapper = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  padding: 16px 0;
  width: 150px;
  position: relative;
  border-radius: 8px;

  &:hover {
    span.title {
      color: var(--default);
    }
  }

  img {
    width: 56px;
    height: 56px;
  }

  ${device.down.md`
    width: 100px;
    justify-self: center;

    img {
      width: 48px;
      height: 48px;
    }
  `}
`;

const JobItemViewAllWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  padding: 16px 0;
  width: 150px;
  position: relative;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    span.title {
      color: var(--default);
    }
  }

  img {
    width: 56px;
    height: 56px;
  }

  ${device.down.md`
    width: 100px;
    justify-self: center;

    img {
      width: 48px;
      height: 48px;
    }
  `}
`;

const JobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  justify-content: center;
  text-align: center;

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`;

const JobItemTitle = styled.span`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
    color: #000;
  `}
`;

const JobItemCount = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  text-align: center;

  ${device.down.lg`
    font-size: 12px;
    line-height: 18px;
    color: #000;
  `}
`;

const BackgroundImage = styled.div`
  width: 62px;
  height: 62px;
  background-image: url('/images/category-desktop.png');
  background-position: ${props => props.position};

  > .hot {
    position: absolute;
    top: 2px;
    left: 85px;
    padding: 0 6px;
    border-radius: 16px;

    font-weight: 700;
    color: #fff;
    background-color: #c8152b;
    font-size: 11px;
    line-height: 16px;
  }

  @media (max-width: ${size.lg}px) {
    width: 42px;
    height: 42px;
    background-image: url('/images/category-mobile.png');

    > .hot {
      left: 50px;
    }
  }
`;

export const QuickJobItem = ({ item, setOpenJobs }) => {
  const router = useRouter();

  const onViewAll = () => {
    setOpenJobs(true);
  };
  return (
    <Fragment key={item.id}>
      {item.id !== 0 ? (
        <JobItemWrapper href={item.url}>
          <BackgroundImage
            position={`-${item.icon_pos?.x}px -${item.icon_pos?.y}px`}
          >
            {item.hot && <span className="hot">HOT</span>}
          </BackgroundImage>

          <JobDescription>
            <JobItemTitle className="title">{item.name}</JobItemTitle>
            {item.total > 0 && (
              <JobItemCount>
                {numberWithDots(item.total || 0)} công việc
              </JobItemCount>
            )}
          </JobDescription>
        </JobItemWrapper>
      ) : (
        <JobItemViewAllWrapper onClick={onViewAll}>
          <BackgroundImage
            position={`-${item.icon_pos?.x}px -${item.icon_pos?.y}px`}
          >
            {item.hot && <span className="hot">HOT</span>}
          </BackgroundImage>

          <JobDescription>
            <JobItemTitle className="title">{item.name}</JobItemTitle>
          </JobDescription>
        </JobItemViewAllWrapper>
      )}
    </Fragment>
  );
};
