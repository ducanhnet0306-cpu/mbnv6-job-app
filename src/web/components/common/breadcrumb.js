import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { Container } from '@/components/common';
import { Resources } from '@/resources';

const BreadcrumbWrapper = styled(Container)`
  background-color: transparent;

  ${device.down.md`
    padding: 0 8px !important;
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
    return <span>{item.name}</span>;
  }

  const url = Resources.url.rootUrl + item.url;

  return (
    <Link href={url} scroll={true}>
      {item.name}
    </Link>
  );
};

export const Breadcrumb = ({ data }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!data || data.length === 0) return null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: data.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url ? `${Resources.url.rootUrl}${item.url}` : undefined
    }))
  };

  return (
    <>
      {mounted && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema)
          }}
        />
      )}

      <BreadcrumbWrapper className="mb-scroll-x-mobile">
        <BreadcrumbList>
          {data.map((item, index) => (
            <Fragment key={index}>
              <BreadcrumbItem>
                <BreadcrumbLinkItem
                  item={item}
                  total={data.length}
                  index={index}
                />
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
    </>
  );
};
