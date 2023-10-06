import dynamic from 'next/dynamic';

const HeadNavDynamic = dynamic(() => import('./head-nav.js'), { ssr: false });

const HeadNavBlock = props => <HeadNavDynamic {...props} />;

export default HeadNavBlock;
