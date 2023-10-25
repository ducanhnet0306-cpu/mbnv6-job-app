import { device } from '@/styles/break-points';
import { getListingCover } from '@/utils/common';
import styled, { css } from 'styled-components';

/** Make image center (vertical, horizontal). */
const CoverContainer = styled.div`
  width: 100%;
  height: 100%;
  border-radius: inherit;
  display: flex;

  .img-container {
    width: 100px;
    height: 100px;
    overflow: hidden;
    margin: auto;
  }

  ${device.down.lg`
    .img-container {
      width: 80px;
      height: 80px;
    }
  `}
`;

const defaultCatCss = css`
  object-fit: none;
  content: url('/images/thumbnail-desktop.png');
  object-position: ${props =>
    `-${props.position?.x}px -${props.position?.y}px`};

  ${device.down.lg`
    content: url('/images/thumbnail-mobile.png');
  `}
`;

const CoverImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;

  ${props => !props.hasImg && defaultCatCss};
`;

/** Render cover của tin đăng, nếu k có avatar của recruiter, load
 * icons mặc định của cat.
 */
export const ListingCover = ({ item, categoryConfig }) => {
  const { imgSrc, position, hasImg } = getListingCover(item, categoryConfig);

  return (
    <CoverContainer>
      <div className="img-container">
        <CoverImg
          src={imgSrc}
          alt={item.title}
          hasImg={hasImg}
          position={position}
        />
      </div>
    </CoverContainer>
  );
};
