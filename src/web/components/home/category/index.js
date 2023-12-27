import { Container } from 'components/common';
import {
  CardCategory,
  CardCategoryContent,
  CardCategoryImage,
  CategoryContent,
  CategoryTitle,
  CategoryWrapper
} from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context';

const Category = () => {
  const router = useRouter();

  const {
    state: {
      common: { isMobile },
      user: { authorized }
    }
  } = useAppContext();

  const onClickCard = (url, isNeedLogin = false) => {
    if (isNeedLogin) {
      if (authorized) {
        if (isMobile) {
          // Mobile cần qua trang đệm là home page của employer (/employer)
          // để khi vào các trang của employer thì back về vẫn là home page của employer (/employer).
          router.push({
            pathname: Resources.pages.employer,
            query: { redirectUrl: url }
          });
        } else {
          router.push(url);
        }
      } else {
        router.push(Resources.mbnPages.login(url));
      }
    } else {
      if (isMobile) {
        // Mobile cần qua trang đệm là home page của employer (/employer)
        // để khi vào các trang của employer thì back về vẫn là home page của employer (/employer).
        router.push({
          pathname: Resources.pages.employer,
          query: { redirectUrl: url }
        });
      } else {
        router.push(url);
      }
    }
  };

  return (
    <Container>
      <CategoryWrapper>
        <CategoryTitle>Dành cho nhà tuyển dụng</CategoryTitle>

        <CategoryContent>
          <CardCategory
            onClick={() => onClickCard(Resources.pages.manageListing, true)}
          >
            <CardCategoryImage>
              <img src="/images/classified.png" />
            </CardCategoryImage>

            <CardCategoryContent>
              <span className="title">Đăng tin & quản lý đăng tin</span>
              <span className="sub-title">
                Đăng tin để tiếp cận hơn <b>1m+</b> ứng viên tiềm năng. <br />{' '}
                Xem và thống kê hiệu quả trực quan
              </span>
            </CardCategoryContent>
          </CardCategory>

          <CardCategory onClick={() => onClickCard(Resources.pages.candidates)}>
            <CardCategoryImage>
              <img src="/images/find-jobseeker.png" />
            </CardCategoryImage>

            <CardCategoryContent>
              <span className="title">Tìm kiếm ứng viên</span>
              <span className="sub-title">
                Chủ động tìm kiếm ứng viên từ kho hồ sơ với <b>50.000+</b> hồ sơ
                chất lượng cao
              </span>
            </CardCategoryContent>
          </CardCategory>

          <CardCategory
            onClick={() => onClickCard(Resources.pages.appliedCandidates, true)}
          >
            <CardCategoryImage>
              <img src="/images/manage-jobseeker.png" />
            </CardCategoryImage>

            <CardCategoryContent>
              <span className="title">Quản lý ứng viên</span>
              <span className="sub-title">
                Xem lại hồ sơ ứng viên đã mua/ứng tuyển. Đặt trạng thái hồ sơ để
                phân loại hồ sơ
              </span>
            </CardCategoryContent>
          </CardCategory>
        </CategoryContent>
      </CategoryWrapper>
    </Container>
  );
};

export default Category;
