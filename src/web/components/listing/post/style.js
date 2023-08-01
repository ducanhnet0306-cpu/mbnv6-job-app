import Link from "next/link";
import styled from "styled-components";
import { Container } from "components/common";
import { Resources } from "resources";
import { device, size } from "styles/break-points";
import { extraListingCover } from "@/utils/common";
import BackgroundImageStatic from "@/components/common/background-image";

export const JobContainer = styled(Container)``;

export const ViewMoreButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  align-self: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: #edf8fc;
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #084ab9;
  margin: 16px 0;
`;

export const JobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    gap: 0;
  `}
`;

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? "#B7EFC3" : "#DADCDF")};
  background-color: ${props => (props.isUrgent ? "#f2fbf6" : "#fff")};
  border-radius: 8px;
  padding: 16px;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    border-radius: 0;
    border: none;
`}
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    gap: 0;
  `}
`;

const JobItemMain = styled.div`
  display: flex;
  gap: 8px;
`;

const JobItemCover = styled.div`
  width: 116px;
  height: 116px;
  border: ${props => (props.isUrgent ? "solid 1px #dfe7eb" : "none")};
  border-radius: 2px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 2px;
  }

  ${device.down.lg`
    width: 86px;
    height: 86px;
    border: none;
  `}
`;

const JobItemDescription = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const JobItemUrgentBadge = styled.div`
  position: relative;
  top: 1px;
  left: -9px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 1px 0 1px 6px;
  background-color: #078959;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
  width: fit-content;
`;

const JobItemTitle = styled.span`
  font-size: 15px;
  line-height: 22.5px;

  a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 5;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
  `}
`;

const JobItemRecruiterName = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 21px;
  color: #64646d;

  span.verified {
    width: 16px;
    height: 16px;
    background-position: -596px -110px;
    border-radius: 50%;
    background-repeat: no-repeat;
    background-image: url(${Resources.icon.backgroundIcons});
  }

  ${device.down.lg`
    gap: 4px;
  `}
`;

const JobItemSalary = styled.span`
  margin-top: auto;
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  color: #d14200;
`;

const JobItemExtra = styled.div`
  display: flex;
  gap: 16px;
`;

const JobItemLocationAndTime = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 13px;
    line-height: 20px;
    color: #64646d;
  }
`;

const JobItemFavoriteIcon = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-repeat: no-repeat;
  background-image: url(${Resources.icon.backgroundIcons});
  background-position: -372px -196px;
  cursor: pointer;
  position: relative;
  z-index: 20;
  margin-left: auto;

  &:hover {
    background-color: rgba(255, 147, 98, 0.3);
  }
`;

const SplitLine = styled.div`
  height: 1px;
  background-color: #dadcdf;

  ${device.up.lg`
    display: none;
  `}
`;

export const JobItem = ({ item, isUrgent, hasSplit }) => (
  <>
    <JobItemWrapper isUrgent={isUrgent}>
      <JobItemContent>
        <JobItemMain>
          <JobItemCover isUrgent={isUrgent}>
            <img src={extraListingCover(item)} alt="cover" />
          </JobItemCover>

          <JobItemDescription>
            {isUrgent && (
              <JobItemUrgentBadge>
                <span>Tuyển gấp</span>
                <BackgroundImageStatic
                  widthSize="18px"
                  heightSize="18px"
                  position="-639px -215px"
                />
              </JobItemUrgentBadge>
            )}

            <JobItemTitle>
              <Link href={item.url}>{item.title}</Link>
            </JobItemTitle>

            <JobItemRecruiterName>
              {item.recruiter_verified && <span className="verified" />}
              <span>{item.recruiter_name}</span>
            </JobItemRecruiterName>

            <JobItemSalary>{item.salary_display}</JobItemSalary>
          </JobItemDescription>
        </JobItemMain>

        <JobItemExtra>
          <JobItemLocationAndTime>
            <BackgroundImageStatic
              widthSize="16px"
              heightSize="16px"
              position="-45px -73px"
            />
            <span>{item.publish_display}</span>
          </JobItemLocationAndTime>

          <JobItemLocationAndTime>
            <BackgroundImageStatic
              widthSize="16px"
              heightSize="16px"
              position="-19px -72px"
            />
            <span>{item.location}</span>
          </JobItemLocationAndTime>

          <JobItemFavoriteIcon />
        </JobItemExtra>
      </JobItemContent>
    </JobItemWrapper>

    {hasSplit && <SplitLine />}
  </>
);

const CreateCVWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  padding: 16px;
  border-radius: 4px;
  margin: 8px 0;
  background-color: #fff;

  h2 {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    text-align: center;
  }

  p {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    text-align: center;
  }
`;

const CreateCVButton = styled.button`
  margin-top: 12px;
  width: 189px;
  height: 40px;
  padding: 8px 16px 8px 16px;
  border-radius: 8px;
  background-color: var(--default);

  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  text-align: center;
  color: #fff;
`;

export const QuickLinkCreateCV = () => (
  <CreateCVWrapper>
    <h2>{'"Có hồ sơ - Có việc làm"'}</h2>
    <p>Tạo hồ sơ ứng viên để tiếp cận được với hàng triệu nhà tuyển dụng.</p>
    <CreateCVButton>Tạo hồ sơ</CreateCVButton>
  </CreateCVWrapper>
);

export const SimilarWrapper = styled.div`
  width: 100%;
  .title-similar {
    ${device.up.lg`
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
    `}
    border: 1px solid var(--cement-lighter);
    padding: 16px;
    border-bottom: 4px solid var(--cement-lightest);
    background-color: var(--state-white);
    .title-title {
      color: var(--cement-darkest);
      font-size: 20px;
      line-height: 30px;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
  }

  ${device.down.lg`
    .title-title {
      font-size: 18px;
      padding: 0 10px;
    }
  `}
`;

export const NotFoundWrapper = styled(Container)`
  padding: 64px 0;
`;

export const SortByWrapper = styled.div`
  padding: 16px;
  display: flex;
  flex-flow: row wrap;
  column-gap: 16px;
  row-gap: 8px;
  align-items: center;
  border-radius: 2px 2px 0 0;

  font-size: 15px;
  line-height: 22.5px;
  background-color: #fff;

  ${device.down.lg`
    padding: 12px 8px;
  `}
`;

export const SortByRadioWrapper = styled.div`
  display: flex;
  gap: 40px;
  align-items: center;

  ${device.down.lg`
    gap: 16px;
  `}
`;

const RadioWrapper = styled.label`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  font-size: 14px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const StyledRadio = styled.input.attrs({ type: "radio" })`
  width: 24px;
  height: 24px;
  border: solid 1px;
  border-radius: 50%;
  border-color: ${props => (props.checked ? "var(--default)" : "#dadcdf")};
  display: grid;
  place-content: center;
  cursor: pointer;

  &:checked:before {
    content: "";
    width: 14.4px;
    height: 14.4px;
    background: var(--default);
    border-radius: 50%;
  }

  ${device.down.lg`
    width: 20px;
    height: 20px;

    &:checked:before {
      width: 12px;
      height: 12px;
    }
  `}
`;

export const Radio = ({ id, label, value, checked, onCheck }) => (
  <RadioWrapper
    onClick={() => {
      if (!checked) {
        onCheck(value);
      }
    }}
  >
    <StyledRadio id={id} name={id} value={value} checked={checked} readOnly />
    {label}
  </RadioWrapper>
);

export const SpecialJobWrapper = styled.div`
  padding: 16px;
  background-color: #b4cffe66;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: solid 1px #6b9ff6;
  border-radius: 2px;

  ${device.down.lg`
    padding: 16px 8px;
    border-top: solid 1px;
    border-bottom: solid 1px;
    border-color: #6b9ff6;
    background-color: #b4cffe33;
    border-radius: 0;
  `}
`;

const SpecialJobItemWrapper = styled.div`
  position: relative;
  background-color: #fff;
  border-radius: 8px;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    border-radius: 2px;
  `}
`;

const SpecialJobBadge = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  z-index: 99;
  background-color: #bf1d28;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 6px;

  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
`;

const SpecialJobContentWrapper = styled.div`
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    padding: 8px;
    gap: 4px;
  `}
`;

const SpecialJobContent = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const SpecialJobCover = styled.div`
  width: 160px;
  height: 124px;
  border-radius: 4px;
  border: solid 1px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    margin: -1px;
    background-image: linear-gradient(#bf1d28, #ffc400);
    border-radius: inherit;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 4px;
    position: relative;
    z-index: 2;
  }

  ${device.down.lg`
    width: 101px;
    height: 101px;
    border-radius: 2px;
  `}
`;

const SpecialJobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 0;
  flex: 1;

  ${device.down.lg`
    padding: 4px;
    gap: 4px;
  `}
`;

const SpecialJobTitle = styled.span`
  font-size: 15px;
  line-height: 23px;

  a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 10;
  }
`;

const SpecialJobCompany = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  font-size: 14px;
  line-height: 21px;

  span.verified {
    width: 16px;
    height: 16px;
    background-position: -596px -110px;
    border-radius: 50%;
    background-repeat: no-repeat;
    background-image: url(${Resources.icon.backgroundIcons});
  }
`;

const SpecialJobSalary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
`;

const SpecialJobTimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;

  &.only-mobile {
    display: none;
  }

  ${device.down.lg`
    &.only-mobile {
      display: flex;
    }

    &.only-desktop {
      display: none;
    }
  `}
`;

const SpecialJobTimeAndLocationItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  font-size: 13px;
  line-height: 19.5px;
  color: #64646d;
`;

const SpecialJobTimeAndLocation = item => (
  <>
    <SpecialJobTimeAndLocationItem>
      <BackgroundImageStatic
        widthSize="16px"
        heightSize="16px"
        position="-45px -73px"
      />
      <span>{item.publish_display}</span>
    </SpecialJobTimeAndLocationItem>

    <SpecialJobTimeAndLocationItem>
      <BackgroundImageStatic
        widthSize="16px"
        heightSize="16px"
        position="-19px -72px"
      />
      <span>{item.location}</span>
    </SpecialJobTimeAndLocationItem>

    <SpecialJobFavoriteIcon />
  </>
);

const SpecialJobFavoriteIcon = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-repeat: no-repeat;
  background-image: url(${Resources.icon.backgroundIcons});
  background-position: -372px -196px;
  cursor: pointer;
  position: relative;
  z-index: 20;
  margin-left: auto;

  &:hover {
    background-color: rgba(255, 147, 98, 0.3);
  }
`;

export const SpecialJobItem = item => (
  <SpecialJobItemWrapper>
    <SpecialJobBadge>
      <span>Nổi bật</span>
      <BackgroundImageStatic
        widthSize="18px"
        heightSize="18px"
        position="-639px -181px"
      />
    </SpecialJobBadge>

    <SpecialJobContentWrapper>
      <SpecialJobContent>
        <SpecialJobCover>
          <img src={extraListingCover(item)} alt="cover" />
        </SpecialJobCover>

        <SpecialJobDescription>
          <SpecialJobTitle>
            <Link href={item.url}>{item.title}</Link>
          </SpecialJobTitle>

          <SpecialJobCompany>
            {item.recruiter_verified && <span className="verified" />}
            {item.recruiter_name}
          </SpecialJobCompany>

          <SpecialJobSalary>{item.salary_display}</SpecialJobSalary>

          <SpecialJobTimeAndLocationWrapper className="only-desktop">
            <SpecialJobTimeAndLocation {...item} />
          </SpecialJobTimeAndLocationWrapper>
        </SpecialJobDescription>
      </SpecialJobContent>

      <SpecialJobTimeAndLocationWrapper className="only-mobile">
        <SpecialJobTimeAndLocation {...item} />
      </SpecialJobTimeAndLocationWrapper>
    </SpecialJobContentWrapper>
  </SpecialJobItemWrapper>
);
