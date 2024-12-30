import styled from 'styled-components';

export const WrapperUpload = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TitleUpload = styled.h3`
  font-size: 13px;
  line-height: 20px;
  font-weight: 700;

  .required {
    color: #bf1d28;
  }
`;

// styled - Files

export const UploadFilesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
  .note {
    font-size: 12px;
    line-height: 18px;
    font-weight: 400;
    color: #64646d;
  }
  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }
`;

export const FileItemWrapper = styled.div`
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  border: 1px solid var(--default);
  border-radius: 4px;
  justify-content: space-between;
  height: 32px;
  width: 100%;
  padding: 5.5px 12px;
  a {
    cursor: pointer;
    &.name {
      width: calc(100% - 20px);
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: var(--default);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  img {
    cursor: pointer;
    height: 100%;
  }
`;

export const UploadFilesWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, 152px);
  gap: 8px;
  align-items: center;
`;

export const Spinner = styled.div`
  position: relative;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;
