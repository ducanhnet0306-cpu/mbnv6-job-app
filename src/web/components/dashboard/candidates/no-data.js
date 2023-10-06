import React from 'react';
import { ButtonMore, ImageNoDataWrapper, NoDataWrapper } from './style';

const NoData = () => {
  return (
    <NoDataWrapper>
      <ImageNoDataWrapper>
        <img src="/images/error.png" />
      </ImageNoDataWrapper>
      <p>Chưa có ứng viên nào ứng tuyển</p>

      <ButtonMore>
        <p>Xem thêm hồ sơ</p>
      </ButtonMore>
    </NoDataWrapper>
  );
};

export default NoData;
