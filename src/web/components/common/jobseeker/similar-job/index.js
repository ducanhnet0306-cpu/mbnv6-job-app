import React from 'react';
import {
  SimilarJobHeaderWrapper,
  SimilarJobList,
  SimilarJobSubTitle,
  SimilarJobTitle,
  SimilarJobWrapper
} from './style';
import CommonJobItem from '../../common-job-item';
import { getJobGA } from '@/utils/ga';

const SimilarJob = props => {
  const { items = [], categoryConfig } = props;

  const onClickItem = item => {
    const data = getJobGA(item);
    dataLayer.push({ ...data, event: 'select_job' });
  };

  return (
    <SimilarJobWrapper>
      <SimilarJobHeaderWrapper>
        <SimilarJobTitle>Việc làm phù hợp</SimilarJobTitle>
        <SimilarJobSubTitle>
          Tin tuyển dụng gợi ý được đổi mới mỗi này. Hãy luôn theo dõi
        </SimilarJobSubTitle>
      </SimilarJobHeaderWrapper>

      <SimilarJobList>
        {items &&
          items.map((item, index) => (
            <CommonJobItem
              key={item.id}
              item={item}
              hasSplit={index < items.length - 1}
              categoryConfig={categoryConfig}
              onClickItem={onClickItem}
            />
          ))}
      </SimilarJobList>
    </SimilarJobWrapper>
  );
};

export default SimilarJob;
