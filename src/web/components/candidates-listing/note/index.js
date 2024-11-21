import { Resources } from 'resources';
import { ContentEmpty, EmptyText } from './style';

const CandidateNote = ({ status }) => {
  return (
    <ContentEmpty isEmpty={status == 'empty'}>
      <img src={`${Resources.icon.staticUrl}/images/error.png`} alt="error" />
      {status == 'empty' && (
        <EmptyText>
          <h3>Không tìm thấy kết quả phù hợp.</h3>
          <span>
            Bạn hãy thử chọn bộ lọc khác. Hoặc có thể tham khảo gợi ý hồ sơ bên
            dưới.
          </span>
        </EmptyText>
      )}
    </ContentEmpty>
  );
};

export default CandidateNote;
