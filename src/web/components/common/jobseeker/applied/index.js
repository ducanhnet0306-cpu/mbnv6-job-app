import React, { useEffect } from 'react';
import { AppliedHeader, AppliedList, AppliedWrapper } from './style';
import CommonJobItem from '../../common-job-item';
import { ViewMoreWrapper } from '@/components/listing/post/style';
import { ViewMoreButton } from '../../form';
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { useAppContext } from '@/context';

const Applied = props => {
  let offset = 0;
  let limit = 4;
  const { categoryConfig } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [appliedJobs, setApppliedJobs] = useState({
    items: [],
    next_total: 0
  });

  // Check xem đang màn hình nào (mobile: 2 items, pc: 4 items).
  useEffect(() => {
    if (isMobile) {
      limit = 2;
    } else {
      limit = 4;
    }
    getInitData(offset, limit);
  }, [isMobile]);

  // getInitData cho case isMobile: true khi load lần đầu.
  const getInitData = async (offset, limit) => {
    const resp = await classifiedServices.getApplied({ offset, limit });
    if (resp.success) {
      setApppliedJobs({
        items: [...resp.data?.items],
        next_total: resp.data?.items.length
      });
    }
  };

  // Call api.
  const getApplied = async (offset, limit) => {
    const resp = await classifiedServices.getApplied({ offset, limit });
    if (resp.success) {
      setApppliedJobs({
        items: [...appliedJobs?.items, ...resp.data?.items],
        next_total: resp.data?.items.length
      });
    }
  };

  // Ấn nút xem thêm tin dăng.
  const onViewMore = async () => {
    setLoading(true);
    if (isMobile) {
      limit = 2;
    }
    getApplied(appliedJobs.items.length, limit);
    setLoading(false);
  };

  const { items, next_total } = appliedJobs;

  return (
    items?.length > 0 && (
      <AppliedWrapper>
        <AppliedHeader>Tin đăng đã ứng tuyển</AppliedHeader>
        <AppliedList>
          {items.map((item, index) => (
            <CommonJobItem
              key={item.id}
              item={item}
              hasSplit={index < items.length - 1}
              categoryConfig={categoryConfig}
              showIsRead
            />
          ))}
        </AppliedList>
        {next_total > 4 && (
          <ViewMoreWrapper>
            <ViewMoreButton onClick={onViewMore} disabled={loading}>
              {`Xem thêm tin đăng`}
              {!loading && <img src="/icons/arrow-down-blue.svg" />}
            </ViewMoreButton>
          </ViewMoreWrapper>
        )}
      </AppliedWrapper>
    )
  );
};

export default Applied;
