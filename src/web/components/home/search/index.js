import { useState } from "react";
import {
  HomeSearchContent,
  HomeSearchWrapper,
  FilterWrapper,
  Input,
  Location,
  SearchButton,
  Sologan
} from "./style";
import BackgroundImageStatic from "../../common/background-image";
import Link from "next/link";

const HomeSearch = ({ cover, coverMobile }) => {
  const [input, setInput] = useState({ keyword: "", location: {} });

  return (
    <HomeSearchWrapper cover={cover} coverMobile={coverMobile}>
      <HomeSearchContent>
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
          <Link href="/candidates" className="slogan">
            {'"Có hồ sơ - Có việc làm"'}
          </Link>{" "}
          <span className="only-pc">
            Tạo hồ sơ ứng viên ngay, chỉ mất vài phút
          </span>
        </Sologan>
      </HomeSearchContent>
    </HomeSearchWrapper>
  );
};

export default HomeSearch;
