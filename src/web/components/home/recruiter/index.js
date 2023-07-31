import { Container } from "@/components/common";
import {
  RecruiterItem,
  RecruiterList,
  RecruiterTitle,
  RecruiterViewMore,
  RecruiterWrapper,
  RecrutierListWrapper,
  Divider
} from "./style";
import { numberWithDots } from "@/utils/common";
import BackgroundImageStatic from "@/components/common/background-image";

const Recruiter = ({ title, items, next_total }) => (
  <Container>
    <RecruiterWrapper>
      <RecrutierListWrapper>
        <RecruiterTitle>
          <h2>{title}</h2>
        </RecruiterTitle>

        <Divider />

        <RecruiterList>
          {items?.map(item => (
            <RecruiterItem key={item.id} {...item} />
          ))}
        </RecruiterList>
      </RecrutierListWrapper>

      {next_total > 0 && (
        <RecruiterViewMore>
          {`Xem thêm ${numberWithDots(next_total)} doanh nghiệp`}
          <BackgroundImageStatic
            widthSize="24px"
            heightSize="24px"
            position="-41px -16px"
          />
        </RecruiterViewMore>
      )}
    </RecruiterWrapper>
  </Container>
);

export default Recruiter;
