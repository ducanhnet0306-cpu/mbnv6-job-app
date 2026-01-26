import { Resources } from '@/resources';
import styled from 'styled-components';
import { device } from '@/styles/break-points';

const ContentEmpty = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  padding: 16px;
  margin-bottom: 8px;
  border-radius: 4px;
  background-color: var(--state-white);

  img {
    width: 180px;
    height: 180px;
  }

  ${device.down.lg`
    padding: 8px 16px;
    gap: 8px;
    
    img {
      width: 98px;
      height: 98px;
    }
  `}
`;

const EmptyText = styled.div`
  color: var(--cement-darkest);
  font-size: 15px;

  h3 {
    line-height: 22.5px;

    font-weight: 700;
    margin-bottom: 6px;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;

    h3 {
      font-size: 14px;
      line-height: 21px;
    }
  `}
`;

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
