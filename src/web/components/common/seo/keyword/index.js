import { useState } from "react";
import Link from "next/link";

import { Container } from "components/common";
import { KeywordTopWrapper, KeywordTopContentBlock, KeywordTopContentWrapper, ButtonKeywordTop } from "./style";

function SEOKeyword(props) {
  const { links } = props;

  const [more, setMore] = useState(true);

  if( !links || links.length == 0 ) return (<></>);

  const listLink = links.map((item, index) => {
    return (
      <KeywordTopContentBlock key={index}>
        <Link href={item.url}>
          <a>{item.title}</a>
        </Link>
      </KeywordTopContentBlock>
    )
  })
  
  return (
    <Container>
      <KeywordTopWrapper>
        <h3>Tìm kiếm theo từ khóa</h3>
        <KeywordTopContentWrapper more={more}>
          {listLink}
        </KeywordTopContentWrapper>
        <ButtonKeywordTop
          more={more}
          setMore={setMore}
        />
      </KeywordTopWrapper>
    </Container>
  );
}

export default SEOKeyword;
