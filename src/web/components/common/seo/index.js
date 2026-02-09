import SEOContent from './content';
import SEOKeyword from './keyword';
import { SplitLine } from '@/components/common';
import SEOFAQ from './faq';

const SEO = props => {
  const { data = {} } = props;
  if (!data) return <></>;
  const hasLink = data.links && data.links.length > 0;
  const hasFooter = data.footer && data.footer.length > 200;
  if (!hasFooter) return null;
  return (
    <>
      <SEOFAQ data={data} />
      <SEOContent data={data} {...props} />
      {hasLink && (
        <>
          <SplitLine heightMobile={8} heightDesktop={24} />
          <SEOKeyword links={data.links} />
        </>
      )}
    </>
  );
};

export default SEO;
