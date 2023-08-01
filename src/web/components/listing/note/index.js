import { useEffect } from "react";
import { Resources } from "resources";
import { ContentClassifiedEmpty, EmptyText, ExpireText } from "./style";

const ClassifiedNote = ({status, searchTerm}) => {

  useEffect(() => {
    if (searchTerm) {
      dataLayer.push({
        event:'search_no_results',
        searchTerm
      })
    }
  }, [])

  return (
    <ContentClassifiedEmpty isEmpty={status == 'empty'}>
      <img
        src={`${Resources.icon.staticUrl}/images/classified-error/error.png`}
        alt=""
      />
      {
        status == '404'?
        <EmptyText><h3>Rất tiếc trang bạn muốn tìm kiếm không tồn tại hoặc tin đăng đã hết hạn!</h3><span>Bạn hãy thay đổi bộ lọc tìm kiếm hoặc xem theo chuyên mục.</span></EmptyText>
        :
        status == 'empty' ?
        <EmptyText><h3>Rất tiếc không tìm thấy kết quả phù hợp!</h3><span>Bạn hãy thay đổi bộ lọc tìm kiếm hoặc xem theo chuyên mục.</span></EmptyText>
        :
        <ExpireText>Tin đăng này đã được giao dịch thành công hoặc hết hạn. Bạn có thể tìm xem những tin đăng tương tự tại Muaban.net</ExpireText>
      }
    </ContentClassifiedEmpty>
  );
};

export default ClassifiedNote;
