import React from 'react';
import { ButtonContent, WaitingWrapper, WrapperBlock } from './style';
import { Resources } from '@/resources';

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

export { BlockInfoVerifyBusiness, BlockInfoWaitingBusiness };
