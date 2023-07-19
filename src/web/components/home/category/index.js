import { Container } from "components/common";
import { CardCategory, CategoryWrapper } from "./style";

const Category = () => {
  return (
    <Container>
      <CategoryWrapper>
        <CardCategory className="job">
          <span className="icon">
            <img src="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/334/4390919f107344e490572c7f406066f1.png" />
          </span>
          <span>
            Việc làm <br />
            đang tuyển
          </span>
        </CardCategory>

        <CardCategory className="candidate">
          <span className="icon">
            <img src="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/334/4390919f107344e490572c7f406066f1.png" />
          </span>
          <span>
            Hồ sơ
            <br />
            ứng viên
          </span>
        </CardCategory>

        <CardCategory className="company">
          <span className="icon">
            <img src="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/334/4390919f107344e490572c7f406066f1.png" />
          </span>
          <span>
            Thông tin
            <br /> doanh nghiệp
          </span>
        </CardCategory>
      </CategoryWrapper>
    </Container>
  );
};

export default Category;
