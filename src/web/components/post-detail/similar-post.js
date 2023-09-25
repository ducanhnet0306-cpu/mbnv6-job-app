import CommonJobItem from '../common/common-job-item';
import {
  SimilarPostHeader,
  SimilarPostList,
  SimilarPostWrapper
} from './style';

const SimilarPost = ({ items = [], categoryConfig }) => {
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
          />
        ))}
      </SimilarPostList>
    </SimilarPostWrapper>
  );
};

export default SimilarPost;
