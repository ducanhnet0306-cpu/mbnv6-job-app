import { Container } from "components/common";
import { CardCategory, CategoryWrapper } from "./style";
import Link from "next/link";

const Category = () => {
  return (
    <Container>
      <CategoryWrapper>
        <Link href="/viec-lam/viec-tim-nguoi">
          <CardCategory className="job">
            <div className="icon-background" />
            <img src="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/334/4390919f107344e490572c7f406066f1.png" />
            <span>
              Việc làm <br />
              đang tuyển
            </span>
          </CardCategory>
        </Link>

        <Link href="/candidate">
          <CardCategory className="candidate">
            <div className="icon-background" />
            <img src="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/334/4390919f107344e490572c7f406066f1.png" />
            <span>
              Hồ sơ
              <br />
              ứng viên
            </span>
          </CardCategory>
        </Link>

        <Link href="/company">
          <CardCategory className="company">
            <div className="icon-background" />
            <img src="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/334/4390919f107344e490572c7f406066f1.png" />
            <span>
              Thông tin
              <br /> doanh nghiệp
            </span>
          </CardCategory>
        </Link>
      </CategoryWrapper>
    </Container>
  );
};

export default Category;
