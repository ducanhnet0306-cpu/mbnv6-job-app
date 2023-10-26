import { Container } from 'components/common';
import { CardCategory, CategoryWrapper } from './style';
import Link from 'next/link';
import { Resources } from '@/resources';
import { toast } from 'react-toastify';

const Category = () => {
  return (
    <Container>
      <CategoryWrapper>
        <Link href={Resources.pages.listing}>
          <CardCategory className="job">
            <div className="icon-background" />
            <img src="/icons/category-3.svg" />
            <span>
              Việc làm <br />
              đang tuyển
            </span>
          </CardCategory>
        </Link>

        <Link href={Resources.pages.candidates}>
          <CardCategory className="candidate">
            <div className="icon-background" />
            <img src="/icons/ho-so-ung-vien.svg" />
            <span>
              Hồ sơ
              <br />
              ứng viên
            </span>
          </CardCategory>
        </Link>

        {/* <Link href={Resources.pages.recruiters}>
          <CardCategory className="company">
            <div className="icon-background" />
            <img src="/icons/thong-tin-doanh-nghiep.svg" />
            <span>
              Thông tin
              <br /> doanh nghiệp
            </span>
          </CardCategory>
        </Link> */}

        <div onClick={() => toast.info('Tính năng đang được phát triển')}>
          <CardCategory className="company">
            <div className="icon-background" />
            <img src="/icons/thong-tin-doanh-nghiep.svg" />
            <span>
              Thông tin
              <br /> doanh nghiệp
            </span>
          </CardCategory>
        </div>
      </CategoryWrapper>
    </Container>
  );
};

export default Category;
