'use client';

import { Breadcrumb, Container, SplitLine } from '@/components/common';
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
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 pt-4 md:pt-6 pb-10">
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

        {/* Header */}
        <div className="mt-4 mb-4 md:mt-8 md:mb-8 border-0 p-0">
          <h1 className="text-[28px] font-bold text-[--default] md:text-[32px] m-0">
            Sơ đồ trang Web Vieclam.net
          </h1>
          <div className="mt-6 h-[2px] w-full bg-[red]"></div>
        </div>

        {/* Grid Layout - Ép 3 cột rõ ràng */}
        <div className="grid grid-cols-1 gap-8 md:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.map((group, index) => (
            <div
              key={index}
              className="flex flex-col pb-4 md:pb-0 border-b border border-[red] md:border-0 last:border-0"
            >
              <h2 className="mb-4 md:mb-6 text-[20px] font-bold text-[#212325] leading-tight">
                {group.title}
              </h2>

              <ul className="m-0 list-none p-0 flex flex-col gap-2 md:gap-3">
                {group.datas?.map((item, idx) => (
                  <li key={idx} className="list-none p-0 m-0 border-none">
                    {!item.is_action || item.is_org ? (
                      <a
                        href={item.url}
                        className={`inline-block text-[15px] transition-all duration-200 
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
                      </a>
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
