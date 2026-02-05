import { useEffect, useState } from 'react';
import { ButtonMoreWrapper, Content } from './style';

const SEOContent = props => {
  const { data } = props;

  const [more, setMore] = useState(true);
  const isMore = data.is_view_more && data.footer && data.footer.length > 500;
  useEffect(() => {
    setMore(isMore);
  }, [data]);

  if (!data) return <></>;

  return (
    <>
      <Content data={data} more={more} {...props} isHome={props.isHome} />

      {isMore ? (
        <ButtonMoreWrapper
          isHome={props.isHome}
          more={more}
          setMore={setMore}
        />
      ) : null}
    </>
  );
};

export default SEOContent;
