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
          <img src="/icons/arrow-right-green.svg" />
        </RecruiterViewMore>
      )}
    </RecruiterWrapper>
  </Container>
);

export default Recruiter;
