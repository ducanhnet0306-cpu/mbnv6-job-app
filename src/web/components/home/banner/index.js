import { useState } from "react";
import {
  BannerContent,
  BannerWrapper,
  FilterWrapper,
  Input,
  Location,
  SearchButton,
  Sologan
} from "./style";
import BackgroundImageStatic from "../../common/background-image";

const Banner = ({ cover, coverMobile }) => {
  const [input, setInput] = useState({ keyword: "", location: {} });

  return (
    <BannerWrapper cover={cover} coverMobile={coverMobile}>
      <BannerContent>
        <FilterWrapper>
          <Input
            placeholder="Nhập tên công việc, công ty..."
            value={input.keyword}
            onChange={e => setInput({ ...input, keyword: e.target.value })}
            icon={
              <BackgroundImageStatic
                className="search-icon"
                widthSize="24px"
                heightSize="24px"
                position="-548px -109px"
              />
            }
          />

          <Location />

          <SearchButton>Tìm ngay</SearchButton>
        </FilterWrapper>

        <Sologan>
          <span className="slogan">"Có hồ sơ - Có việc làm"</span>{" "}
          <span className="only-pc">
            Tạo hồ sơ ứng viên ngay, chỉ mất vài phút
          </span>
        </Sologan>
      </BannerContent>
    </BannerWrapper>
  );
};

export default Banner;
