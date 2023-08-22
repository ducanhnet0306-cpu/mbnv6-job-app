import CommonJobItem from '../common/common-job-item';
import {
  SimilarPostHeader,
  SimilarPostItemWrapper,
  SimilarPostList,
  SimilarPostWrapper
} from './style';

const SimilarPost = ({ items = [] }) => {
  return (
    <SimilarPostWrapper>
      <SimilarPostHeader>Việc làm tương tự</SimilarPostHeader>
      <SimilarPostList>
        {items.map(item => (
          <SimilarPostItemWrapper key={item.id}>
            <CommonJobItem {...item} />
          </SimilarPostItemWrapper>
        ))}
      </SimilarPostList>
    </SimilarPostWrapper>
  );
};

export default SimilarPost;
