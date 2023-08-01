import { useState } from "react";
import {
  JobListWrapper,
  JobItem,
  SimilarWrapper,
  SortByWrapper,
  SortByRadioWrapper,
  Radio,
  JobContainer,
  SpecialJobWrapper,
  SpecialJobItem,
  QuickLinkCreateCV,
  ViewMoreButton
} from "./style";
import { Constant } from "resources";
import { SplitLine } from "@/components/common";
import { numberWithDots } from "@/utils/common";
import BackgroundImageStatic from "@/components/common/background-image";

const SortBy = { default: "default", urgent: "urgent", company: "company" };

const QuickLinkCreateCVIndex = 9;

const ListingPosting = ({ classifieds, similars, specials, total }) => {
  const [sortBy, setSortBy] = useState(SortBy.default);

  const classifiedLength = classifieds.length || 0;
  const showSimilar = classifiedLength <= 5 && similars && similars.length;

  const onChangeSortBy = sortBy => {
    setSortBy(sortBy);
  };

  const top10Classifieds = classifieds.slice(0, QuickLinkCreateCVIndex);
  const restClassifieds = classifieds.slice(QuickLinkCreateCVIndex + 1);

  return (
    <JobContainer>
      <SortByWrapper>
        <span>Lọc tin theo:</span>
        <SortByRadioWrapper>
          <Radio
            id={SortBy.default}
            label="Mặc định"
            value={SortBy.default}
            checked={sortBy === SortBy.default}
            onCheck={onChangeSortBy}
          />
          <Radio
            id={SortBy.urgent}
            label="Tuyển gấp"
            value={SortBy.urgent}
            checked={sortBy === SortBy.urgent}
            onCheck={onChangeSortBy}
          />
          <Radio
            id={SortBy.company}
            label="Tin công ty"
            value={SortBy.company}
            checked={sortBy === SortBy.company}
            onCheck={onChangeSortBy}
          />
        </SortByRadioWrapper>
      </SortByWrapper>

      <SpecialJobWrapper>
        {specials.map(item => (
          <SpecialJobItem key={item.id} {...item} />
        ))}
      </SpecialJobWrapper>

      <SplitLine heightMobile={8} heightDesktop={8} />

      <JobListWrapper>
        {top10Classifieds.map((item, index) => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit={index < top10Classifieds.length - 1}
          />
        ))}
      </JobListWrapper>

      <QuickLinkCreateCV />

      <JobListWrapper>
        {restClassifieds.map(item => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit
          />
        ))}

        {total > Constant.pagination.limit && (
          <ViewMoreButton>
            {`Xem thêm ${numberWithDots(total - classifieds.length)} tin`}
            <BackgroundImageStatic
              widthSize="24px"
              heightSize="24px"
              position="-41px -16px"
            />
          </ViewMoreButton>
        )}
      </JobListWrapper>

      {showSimilar && (
        <SimilarWrapper>
          <div className="title-similar">
            <h2 className="title-title">Có thể bạn đang tìm</h2>
          </div>
          {similars.map(item => (
            <JobItem key={item.id} item={item} />
          ))}
        </SimilarWrapper>
      )}
    </JobContainer>
  );
};

ListingPosting.defaultProps = {
  classifieds: [],
  specials: [],
  similars: []
};

export default ListingPosting;
