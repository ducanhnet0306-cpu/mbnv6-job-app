import React from 'react';
import { ButtonMore, ImageNoDataWrapper, NoDataWrapper } from './style';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';

const NoData = () => {
  const router = useRouter();
  const handleClick = () => {
    router.push(Resources.pages.candidates);
  };

  return (
    <NoDataWrapper>
      <ImageNoDataWrapper>
        <img src="/images/error.png" alt="error" />
      </ImageNoDataWrapper>
      <p>Chưa có ứng viên nào ứng tuyển</p>

      <ButtonMore onClick={handleClick}>
        <p>Xem thêm hồ sơ</p>
      </ButtonMore>
    </NoDataWrapper>
  );
};

export default NoData;
