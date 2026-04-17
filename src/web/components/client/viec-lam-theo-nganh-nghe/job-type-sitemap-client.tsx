'use client';

import { Breadcrumb, Container } from '@/components/common';
import { removeAccents } from '@/utils/common';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { ChangeEvent, MouseEvent, useState } from 'react';

interface JobTypeSitemapProps {
  name: string;
  url: string;
}

const JobTypeSitemapClient = ({ data }: { data: JobTypeSitemapProps[] }) => {
  const router = useRouter();
  const [listFind, setListFind] = useState<JobTypeSitemapProps[]>(data);

  const search = (e: ChangeEvent<HTMLInputElement>): void => {
    const keyword = removeAccents(e.target.value);

    const listFinding = data.filter(item => {
      const name = removeAccents(item.name);
      return name.includes(keyword);
    });

    setListFind(listFinding);
  };

  const onHandleLink = (
    e: MouseEvent<HTMLAnchorElement>,
    item: JobTypeSitemapProps
  ) => {
    e.preventDefault();
    router.push(item.url);
  };

  return (
    <Container style={{ marginBottom: '32px' }}>
      <div className="flex flex-col gap-1 lg:gap-[20px] ">
        <Breadcrumb
          data={[
            {
              url: '/',
              name: 'Trang chủ'
            },
            {
              url: '/viec-lam-theo-tinh-thanh',
              name: 'Tra cứu tìm việc làm theo ngành nghề'
            }
          ]}
        />

        <h2 className="lg:text-[24px] text-[18px] text-[#084AB9] font-bold lg:pl-0 lg:pr-0 pl-2 pr-2 mb-3">
          Tra cứu việc làm theo ngành nghề
        </h2>

        <div className="relative w-full lg:pl-0 lg:pr-0 pl-2 pr-2 mb-3">
          <input
            type="text"
            placeholder="Tìm kiếm ngay"
            onChange={search}
            className="w-full h-10 pl-[45px] pr-12 border border-[#ecedef] bg-white rounded text-base text-black font-normal outline-none leading-[22px] transition-all duration-100 placeholder:text-[var(--cement-dark)]"
          />
          <button
            type="button"
            className="absolute top-2 lg:left-3 left-5 w-6 h-6 bg-[url('/icons/24/search-gray.svg')] bg-no-repeat cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-[8px] lg:gap-y-[32px] gap-x-[220px] w-full">
          {listFind.map(item => (
            <div
              key={item.url}
              className="lg:text-[20px] lg:font-bold cursor-pointer text-[14px] lg:pl-0 lg:pr-0 pl-2 pr-2"
            >
              <Link
                className="hover:text-[#084AB9] hover:underline decoration-[#084AB9]"
                href={item.url}
                onClick={e => onHandleLink(e, item)}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default JobTypeSitemapClient;
