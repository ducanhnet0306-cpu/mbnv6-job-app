'use client';

import { Breadcrumb, Container, SplitLine } from '@/components/common';
import Link from 'next/link';
import React from 'react';

interface SitemapGroup {
  title: string;
  datas: Array<{
    name: string;
    url: string;
    is_action?: boolean;
    is_org?: boolean;
  }>;
}

export default function SitemapContent({ data }: { data: SitemapGroup[] }) {
  return (
    <Container style={{ marginBottom: '28px' }}>
      <div className="w-full max-xl:px-4 max-md:px-2">
        <Breadcrumb
          data={[
            {
              url: '/',
              name: 'Trang chủ'
            },
            {
              url: '/so-do-trang-web',
              name: 'Sơ đồ trang web'
            }
          ]}
        />
      </div>
      <div className="mx-auto pt-5 max-xl:px-4 max-xl:pt-1">
        {/* Header */}
        <div className="mb-4 md:mb-8 border-0 p-0">
          <h1 className="text-[18px] font-bold text-[--default] md:text-[24px] m-0">
            Sơ đồ trang Web Vieclam.net
          </h1>
          <div className="mt-6 max-md:mt-4 h-[2px]  w-full bg-[#B1B3B5] max-md:hidden"></div>
        </div>

        {/* Grid Layout - Ép 3 cột rõ ràng */}
        <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((group, index) => (
            <div
              key={index}
              className="flex flex-col  md:border-0 last:border-0 max-md:pb-4 max-md:border-b  max-md:border-solid max-md:border-[#D7D7D7]"
            >
              <h2 className="mb-2 md:mb-4 text-[20px] max-md:text-[15px] font-bold text-[#212325] leading-tight">
                {group.title}
              </h2>

              <ul className="m-0 list-none p-0 flex flex-col gap-2 md:gap-3">
                {group.datas?.map((item, idx) => (
                  <li key={idx} className="list-none p-0 m-0 border-none">
                    {!item.is_action || item.is_org ? (
                      <Link
                        href={item.url}
                        className={`inline-block text-[16px] max-md:text-sm transition-all duration-200 
                          hover:text-[#084AB9] hover:underline decoration-[#084AB9]
                          ${
                            item.is_action
                              ? 'mt-2 flex items-center font-bold text-[#084AB9]'
                              : 'font-medium text-[#000] no-underline'
                          }`}
                      >
                        {item.name}
                        {item.is_action && (
                          <span className="ml-1 text-[18px] leading-none">
                            »
                          </span>
                        )}
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
