import { getSelectJobGA } from '@/utils/ga';
import CommonJobItem from '../common/common-job-item';
import {
  SimilarPostHeader,
  SimilarPostList,
  SimilarPostWrapper
} from './style';

const SimilarPost = ({ items = [], categoryConfig }) => {
  const onClickItem = item => {
    const data = getSelectJobGA(item);
    dataLayer.push(data);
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
