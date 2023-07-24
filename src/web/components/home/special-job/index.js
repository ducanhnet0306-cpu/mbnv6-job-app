import { Container } from "@/components/common";
import {
  SpecialJobBackground,
  SpecialJobContent,
  SpecialJobItem,
  SpecialJobList,
  SpecialJobListWrapper,
  SpecialJobTitle,
  SpecialJobViewMore
} from "./style";
import BackgroundImageStatic from "@/components/common/background-image";
import { numberWithDots } from "@/utils/common";

const SpecialJob = ({ title, items, next_total }) => {
  return (
    <Container>
      <SpecialJobBackground />

      <SpecialJobContent>
        <SpecialJobTitle>
          <h2>{title}</h2>
          <BackgroundImageStatic
            widthSize="32px"
            heightSize="32px"
            position="-1110px -19px"
          />
        </SpecialJobTitle>

        <SpecialJobListWrapper>
          <SpecialJobList>
            {items.map(item => (
              <SpecialJobItem key={item.id} {...item} />
            ))}
          </SpecialJobList>

          {next_total > 0 && (
            <SpecialJobViewMore>
              {`Xem thêm ${numberWithDots(next_total)} tin`}

              <BackgroundImageStatic
                widthSize="24px"
                heightSize="24px"
                position="-18px -16px"
              />
            </SpecialJobViewMore>
          )}
        </SpecialJobListWrapper>
      </SpecialJobContent>
    </Container>
  );
};

export default SpecialJob;
