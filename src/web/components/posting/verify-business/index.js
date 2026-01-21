import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import { Resources } from '@/resources';

const StyledWrapper = css`
  display: flex;
  padding: 12px 16px;
  flex-direction: column;
  gap: 4px;
  background-color: #fffced;
  border-radius: 8px;
  border: 1px solid #ffe880;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  width: 100%;
  ${device.down.lg`
     padding: 8px;
  `}
`;

export const WrapperBlock = styled.div`
  ${StyledWrapper}

  .title {
    font-size: 13px;
    line-height: 20px;
    font-weight: 700;
  }

  ul {
    margin-left: 20px;
    li b {
      color: #078959;
      font-weight: 700;
    }
  }
`;

export const ButtonContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  justify-content: center;

  .btn-create {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    width: 98px;
    height: 40px;
    padding: 8px 16px;
    font-size: 15px;
    line-height: 21px;
    font-weight: 700;
    background-color: #02296a;
    color: var(--state-white);
    cursor: pointer;
  }
  .btn-reload {
    color: #003a9b;
    text-decoration: underline;
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    cursor: pointer;
  }
`;

export const WaitingWrapper = styled.div`
  ${StyledWrapper}
  flex-direction: row;
  align-items: center;
  gap: 8px;
  img {
    width: 48px;
    height: 48px;
  }
  > span {
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
  }
  ${device.down.lg`
     padding: 12px 16px;
  `}
`;

const RejectWrapper = styled.div`
  ${StyledWrapper}
  flex-direction: row;
  align-items: flex-start;
  gap: 8px;
  img {
    width: 48px;
    height: 48px;
  }

  .left-content {
    display: flex;
    flex-direction: column;
    gap: 7px;
    font-size: 12px;
    line-height: 20px;
    font-weight: 400;

    .view-more {
      color: #003a9b;
      text-decoration: underline;
      cursor: pointer;
      font-size: 13px;
    }

    .reject {
      color: #bf1d28;
      font-weight: 700;
      font-size: 13px;
    }

    ${device.down.lg`
     padding: 0;
     gap: 4px;
    `}
  }
`;

const BlockInfoVerifyBusiness = ({ actionReload }) => {
  const actionCreate = () => {
    window.open(Resources.pages.manageBusiness);
  };

  return (
    <WrapperBlock>
      <span className="title">Chưa có thông tin doanh nghiệp</span>
      <span className="sub-title">
        Tạo thông tin nhanh chỉ với 3 bước và mở khóa rất nhiều quyền lợi:
      </span>
      <ul>
        <li>Hiển thị tin đăng với tư cách doanh nghiệp</li>
        <li>
          Tặng tới 35 hồ sơ ứng viên <b>trị giá 700k</b>
        </li>
      </ul>
      <ButtonContent>
        <span className="btn-create" onClick={actionCreate}>
          Tạo ngay
        </span>

        <span className="btn-reload" onClick={actionReload}>
          Tải lại nếu bạn đã tạo thông tin thành công
        </span>
      </ButtonContent>
    </WrapperBlock>
  );
};

const BlockInfoWaitingBusiness = () => {
  return (
    <WaitingWrapper>
      <img src={`/images/post/waiting-approve-business.png`} alt="" />
      <span>
        Đã tạo thành công thông tin doanh nghiệp và sẽ hiển thị sau khi được
        duyệt, bạn có thể tiếp tục đăng tin.
      </span>
    </WaitingWrapper>
  );
};

const BlockInfoRejectBusiness = () => {
  return (
    <RejectWrapper>
      <img src={`/images/post/org-rejected.png`} alt="" />
      <div className="left-content">
        <span className="reject">Có lỗi vi phạm!</span>
        <span>
          Thông tin doanh nghiệp không được duyệt. Bạn vui lòng xác minh lại để
          được đăng tin với tư cách doanh nghiệp.
        </span>
        <span
          className="view-more"
          onClick={() => window.open(Resources.pages.manageBusiness)}
        >
          Xem chi tiết lỗi
        </span>
      </div>
    </RejectWrapper>
  );
};

const RenderBusinessInfo = ({ status = '', actionReload }) => {
  switch (status) {
    case 1: {
      return <BlockInfoVerifyBusiness actionReload={actionReload} />;
    }
    case 2: {
      return <BlockInfoWaitingBusiness />;
    }
    case 3: {
      return null;
    }
    case 4: {
      return <BlockInfoWaitingBusiness />;
    }
    case 5: {
      return <BlockInfoRejectBusiness />;
    }
    default:
      return null;
  }
};

export default RenderBusinessInfo;
