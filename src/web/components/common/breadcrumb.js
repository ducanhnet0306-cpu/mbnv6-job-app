import styled from 'styled-components';
import { device } from 'styles/break-points';
import { Resources } from 'resources';
import { Container } from 'components/common';
import Link from 'next/link';
import { Fragment } from 'react';

const BreadcrumbWrapper = styled(Container)`
  background-color: transparent;

  ${device.down.md`
    padding: 0 8px;
    width: 100%;
    white-space: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
  `}

  ${device.up.lg`
    display: block;
    padding: 0;
  `}
`;

const BreadcrumbList = styled.ol`
  list-style: none;
  display: flex;
  align-items: center;
  user-select: none;
  height: 100%;
  gap: 8px;
  padding: 12px 0;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const BreadcrumbItem = styled.li`
  font-size: 14px;
  position: relative;
  width: auto;

  a {
    color: var(--cement-dark);
    max-width: 300px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &:last-child {
    a {
      color: var(--cement-darkest);
    }
  }

  &:last-child {
    max-width: 300px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    ${device.down.md`
      max-width: 100%;
      overflow: unset;
    `}
  }
`;

const BreadcrumbLinkItem = ({ item, index, total }) => {
  if (item.url === '' || total - index === 1) {
    return <span property="name">{item.name}</span>;
  }
  const url = Resources.url.rootUrl + item.url;
  return (
    <Link href={url} scroll={true} property="item" typeof="WebPage">
      <span property="name">{item.name}</span>
    </Link>
  );
};

export const Breadcrumb = ({ data }) => {
  return (
    <BreadcrumbWrapper className="mb-scroll-x-mobile">
      <BreadcrumbList vocab="https://schema.org/" typeof="BreadcrumbList">
        {data?.map((item, index) => (
          <Fragment key={index}>
            <BreadcrumbItem property="itemListElement" typeof="ListItem">
              <BreadcrumbLinkItem
                item={item}
                total={data.length}
                index={index}
              />
              <meta property="position" content={index + 1}></meta>
            </BreadcrumbItem>

            {index < data.length - 1 && (
              <img
                src="/icons/breadcrumb-arrow-right.svg"
                alt="arrow"
                width={16}
                height={16}
              />
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </BreadcrumbWrapper>
  );
};
