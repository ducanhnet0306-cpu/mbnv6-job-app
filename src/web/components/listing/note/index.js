import { Resources } from 'resources';
import { ContentClassifiedEmpty, EmptyText, ExpireText } from './style';

const ClassifiedNote = ({ status }) => {
  return (
    <ContentClassifiedEmpty isEmpty={status == 'empty'}>
      <img src={`${Resources.icon.staticUrl}/images/error.png`} alt="error" />
      {status == '404' ? (
        <EmptyText>
          <h3>
            Rất tiếc trang bạn muốn tìm kiếm không tồn tại hoặc tin đăng đã hết
            hạn!
          </h3>
          <span>Bạn hãy thử từ khoá tìm kiếm hoặc chọn bộ lọc khác</span>
        </EmptyText>
      ) : status == 'empty' ? (
        <EmptyText>
          <h3>Không tìm thấy kết quả phù hợp.</h3>
          <span>
            Bạn hãy thử chọn bộ lọc khác. Hoặc có thể tham khảo gợi ý hồ sơ bên
            dưới.
          </span>
        </EmptyText>
      ) : (
        <ExpireText>
          Tin đăng này đã được giao dịch thành công hoặc hết hạn. Bạn có thể tìm
          xem những tin đăng tương tự tại Muaban.net
        </ExpireText>
      )}
    </ContentClassifiedEmpty>
  );
};

export default ClassifiedNote;
