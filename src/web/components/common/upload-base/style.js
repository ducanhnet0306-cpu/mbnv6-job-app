import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const WrapCropImage = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 20px;

  .cropper-crop-box,
  .cropper-view-box {
    border-radius: 50%;
  }

  .cropper-view-box {
    box-shadow: 0 0 0 1px #39f;
    outline: 0;
  }

  .cropper-face {
    background-color: inherit !important;
  }

  .cropper-dashed,
  .cropper-point.point-se,
  .cropper-point.point-sw,
  .cropper-point.point-nw,
  .cropper-point.point-ne,
  .cropper-line {
    display: none !important;
  }

  .cropper-view-box {
    outline: inherit !important;
  }
`;

export const WrapperButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2;
  gap: 2%;
  width: 100%;
  padding: 2%;
  padding-bottom: 0;
`;
