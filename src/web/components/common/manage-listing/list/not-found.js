import { device } from '@/styles/break-points';
import { Resources } from 'resources';
import styled from 'styled-components';
import { Button, ButtonVariant } from '../../form';
import { useRouter } from 'next/router';

const NewsEmptyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  gap: 16px;
  min-height: 380px;
  background-color: #fff;
  min-height: ${props => props.minHeight};
  ${device.up.lg`
    min-height: 500px;
  `}

  .desc {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-weight: 400;
    font-size: 15px;
  }
  .link-post {
    width: 158px;
  }
`;

const notFoundPosting = `${Resources.images.staticUrl}/images/not-found-posting.png`;
const NewsNotFoundImage = styled.div`
  background: url(${notFoundPosting}) no-repeat center;
  height: 200px;
  width: 199px;
`;

export const ListingNotFound = () => {
  const router = useRouter();
  return (
    <NewsEmptyWrapper>
      <NewsNotFoundImage />
      <div className="desc">
        <span>
          <b>Không tìm thấy tin đăng nào</b>
        </span>
        <span>Bạn hiện không có tin đăng nào, đăng tin ngay!</span>
      </div>

      <Button
        variant={ButtonVariant.solidBlue}
        type="submit"
        className="link-post"
        onClick={() => router.push(Resources.pages.postingFlow)}
      >
        Đăng tin miễn phí
      </Button>
    </NewsEmptyWrapper>
  );
};
