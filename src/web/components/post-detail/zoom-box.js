import ZoomBoxStyle from '@/styles/zoom-box';
import dynamic from 'next/dynamic';
const ZoomBoxDynamic = dynamic(() => import('react-image-lightbox'), {
  ssr: false
});

const ZoomBox = props => {
  return (
    <>
      <ZoomBoxStyle />
      <ZoomBoxDynamic {...props} />
    </>
  );
};

export default ZoomBox;
