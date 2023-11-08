import { getSelectJobGA } from '@/utils/ga';
import CommonJobItem from '../common/common-job-item';
import {
  SimilarPostHeader,
  SimilarPostList,
  SimilarPostWrapper
} from './style';
import { Constant } from '@/resources';

const SimilarPost = ({ items = [], categoryConfig }) => {
  const onClickItem = item => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      post_listing: Constant.ga.post_list_name.similar
    });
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
