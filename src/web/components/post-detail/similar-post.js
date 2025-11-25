import { getSelectJobGA } from '@/utils/ga';
import {
  ArrowButtons,
  SimilarPostHeader,
  SimilarPostList,
  SimilarPostWrapper
} from './style';
import { Constant } from '@/resources';
import { useEffect, useState } from 'react';
import CommonJobItemHome from '../common/common-job-item-home';
import { useAppContext } from '@/context';

const OFFSET = 4;
const SimilarPost = ({ items = [], categoryConfig }) => {
  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();
  const getTotalPage = () => {
    const delta = Math.floor(items.length / OFFSET);
    return items.length % OFFSET === 0 ? delta : delta + 1;
  };

  const [similars, setSimilars] = useState(items.slice(0, OFFSET));
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(() => getTotalPage());

  useEffect(() => {
    setTotalPage(getTotalPage());
    setSimilars(items.slice(0, OFFSET));
    setPage(1);
  }, [items]);

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      user_id: self?.id ?? null,
      jobseeker_id: jobseeker?.user_id ?? null,
      post_listing
    });
  };

  const sliceSimilars = page => {
    const from = (page - 1) * OFFSET;
    return items.slice(from, from + OFFSET);
  };

  const onGetPrevs = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      setSimilars(sliceSimilars(newPage));
    }
  };

  const onGetNexts = () => {
    if (page < totalPage) {
      const newPage = page + 1;
      setPage(newPage);
      setSimilars(sliceSimilars(newPage));
    }
  };

  return (
    <SimilarPostWrapper>
      <SimilarPostHeader>
        <h3>Việc làm dành cho bạn</h3>

        <ArrowButtons>
          <button type="button" onClick={onGetPrevs} disabled={page < 2}>
            <img alt="" src="/icons/similar-arrow-left.svg" />
          </button>
          <button
            type="button"
            onClick={onGetNexts}
            disabled={page === totalPage}
          >
            <img alt="" src="/icons/similar-arrow-right.svg" />
          </button>
        </ArrowButtons>
      </SimilarPostHeader>

      <SimilarPostList>
        {similars.map(item => (
          <CommonJobItemHome
            key={item.id}
            item={item}
            onTrackingGA={onTrackingGA}
            post_listing={Constant.ga.post_list_name.similar}
          />
        ))}
      </SimilarPostList>
    </SimilarPostWrapper>
  );
};

export default SimilarPost;
