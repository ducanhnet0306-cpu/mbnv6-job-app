import { Resources } from '@/resources';
import styled from 'styled-components';

const IconUpload = `${Resources.images.staticUrl}/icons/arrow-up-blue.svg`;

export const Wrapper = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;
  .label {
    font-size: 13px;
    font-weight: 700;
  }
`;

export const ContentImage = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  .logo-wrapper {
    position: relative;
    width: 108px;
    height: 108px;
    border: 1px solid var(--gray30);
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 100%;
      height: 100%;
      border-radius: 8px;
      position: absolute;
    }
  }
  .description {
    color: var(--gray70);
    font-size: 12px;
    font-weight: 400;
  }
`;

export const UploadImageWrapper = styled.div`
  width: 97px;
  height: 32px;
  cursor: pointer;
  border: 1px dashed var(--default);
  border-radius: 4px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background-color: #ecf6fe;
  .title {
    color: ${props => (props.isError ? '#BF1D28' : 'var(--default)')};
    font-size: 17px;
    font-weight: 700;
  }
  ${props => (props.disableBtn ? 'pointer-events: none; opacity: 0.5;' : null)}
  .icon {
    width: 20px;
    height: 20px;
    background: url(${IconUpload}) center no-repeat;
  }
`;

export const ButtonRemove = styled.button`
  position: absolute;
  top: 3px;
  right: 2px;
  background-color: transparent;
  background-image: url(${Resources.icon.staticUrl}/icons/x-button.svg);
  background-size: 20px;
  background-position: center;
  background-repeat: no-repeat;
  width: 24px;
  height: 24px;
  ${props =>
    props.disableBtn
      ? 'pointer-events: none; opacity: 0.5; background-image:none;'
      : null}
`;
