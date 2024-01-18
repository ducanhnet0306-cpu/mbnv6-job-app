import React, { useEffect } from 'react';
import { AppliedHeader, AppliedList, AppliedWrapper } from './style';
import CommonJobItem from '../../common-job-item';
import { ViewMoreWrapper } from '@/components/listing/post/style';
import { ViewMoreButton } from '../../form';
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { useAppContext } from '@/context';
import { getSelectJobGA } from '@/utils/ga';

const Applied = props => {
  let offset = 0;
  let limit = 4;
  const { categoryConfig, setTotalApplied } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [totalItems, setTotalItems] = useState(0);
  const [appliedJobs, setAppliedJobs] = useState([]);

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
      setTotalItems(resp.data?.total);
      setTotalApplied(resp.data?.total);
      setAppliedJobs([...resp.data?.items]);
    }
  };

  // Call api.
  const getApplied = async (offset, limit) => {
    const resp = await classifiedServices.getApplied({ offset, limit });
    if (resp.success) {
      setAppliedJobs([...appliedJobs, ...resp.data?.items]);
    }
  };

  // Ấn nút xem thêm tin dăng.
  const onViewMore = async () => {
    setLoading(true);
    if (isMobile) {
      limit = 2;
    }
    getApplied(appliedJobs?.length, limit);
    setLoading(false);
  };

  return (
    appliedJobs?.length > 0 && (
      <AppliedWrapper>
        <AppliedHeader>Tin đăng đã ứng tuyển</AppliedHeader>
        <AppliedList>
          {appliedJobs.map((item, index) => (
            <CommonJobItem
              key={item.id}
              item={item}
              hasSplit={index < appliedJobs.length - 1}
              categoryConfig={categoryConfig}
              showIsRead
            />
          ))}
        </AppliedList>
        {appliedJobs?.length < totalItems && (
          <ViewMoreWrapper>
            <ViewMoreButton onClick={onViewMore} disabled={loading}>
              {`Xem thêm tin đăng`}
              {!loading && (
                <img
                  src="/icons/arrow-down-blue.svg"
                  width={20}
                  height={20}
                  alt="more"
                />
              )}
            </ViewMoreButton>
          </ViewMoreWrapper>
        )}
      </AppliedWrapper>
    )
  );
};

export default Applied;
