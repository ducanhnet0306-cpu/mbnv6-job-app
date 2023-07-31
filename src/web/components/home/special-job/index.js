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
import { useState } from "react";
import { jobServices } from "@/services";

const SpecialJob = ({ initSpecialJobs }) => {
  const [specialJobs, setSpecialJobs] = useState(
    initSpecialJobs || { items: [], next_total: 0 }
  );

  const onViewMore = async () => {
    const resp = await jobServices.getSpecialJobs({
      offset: specialJobs.items.length,
      limit: 10
    });
    setSpecialJobs({
      next_total: resp.next_total,
      items: [...specialJobs.items, ...resp.items]
    });
  };

  const { items, next_total } = specialJobs;

  return (
    <Container>
      <SpecialJobBackground />

      <SpecialJobContent>
        <SpecialJobTitle>
          <h2>Việc làm nổi bật</h2>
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
            <SpecialJobViewMore onClick={onViewMore}>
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
