import { getJobGA } from '@/utils/ga';
import CommonJobItem from '../common/common-job-item';
import {
  SimilarPostHeader,
  SimilarPostList,
  SimilarPostWrapper
} from './style';

const SimilarPost = ({ items = [], categoryConfig }) => {
  const onClickItem = item => {
    const data = getJobGA(item);
    dataLayer.push({ ...data, event: 'select_job' });
  };

  return (
    <SimilarPostWrapper>
      <SimilarPostHeader>Việc làm tương tự</SimilarPostHeader>
      <SimilarPostList>
        {items.map((item, index) => (
          <CommonJobItem
            key={item.id}
            item={item}
            hasSplit={index < items.length - 1}
            categoryConfig={categoryConfig}
            onClickItem={onClickItem}
          />
        ))}
      </SimilarPostList>
    </SimilarPostWrapper>
  );
};

export default SimilarPost;
