import { Input } from '@/components/common/form';
import { useState } from 'react';
import styled from 'styled-components';
import UploadFiles from '../upload-files';

export const VerifyComponentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const VerifyComponentLevel = styled.div`
  border-bottom: 1px solid #ecedef;
  width: 100%;
`;

export const VerifyComponentLevelItem = styled.div`
  margin: 0 24px;
  display: flex;
`;

export const Level = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: ${props => (props.isActive ? 'var(--default)' : '#808089')};
  width: 127px;
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: ${props =>
    props.isActive ? '1px solid var(--default)' : 'none'};
`;

export const LevelWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 24px;
`;

export const LevelContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const LevelContentItem = styled.div`
  display: flex;
  flex-direction: column;

  .title {
    display: flex;
    gap: 12px;
    align-items: center;

    .circle {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #b1b3b5;
    }

    .content {
      font-size: 13px;
      font-weight: 700;
      line-height: 19.5px;

      .required {
        color: #bf1d28;
      }
    }
  }

  .value {
    border-left: 1px solid ${props => (props.isError ? '#BF1D28' : '#b1b3b5')};
    padding: 12px 20px 16px 12px;
    margin-left: 3px;
    display: flex;
    gap: 4px;
    flex-direction: column;

    button {
      span {
        font-size: 14px;
        font-weight: 700;
        line-height: 21px;
      }
    }

    .note {
      font-size: 12px;
      line-height: 18px;
      color: #64646d;
    }

    input {
      max-width: 472px;
    }

    .error {
      font-size: 12px;
      line-height: 18px;
      color: #bf1d28;
    }
  }
`;

export const LevelComponent = ({
  valueInputEmail,
  setValueInputEmail,
  files,
  setFiles,
  checkEmailValid,
  emailValidData,
  setEmailValidData
}) => {
  const handleChangeEmail = e => {
    setValueInputEmail(e.target.value);
    setEmailValidData(null);
  };

  const handleRemoveFile = file => {
    const newFiles = files.filter(f => f.fileName != file.fileName);

    setFiles(newFiles);
  };

  return (
    <LevelContent>
      <LevelContentItem>
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Giấy phép kinh doanh <span className="required">*</span>
          </span>
        </div>
        <div className="value">
          <UploadFiles
            files={files}
            setFiles={setFiles}
            removeFile={handleRemoveFile}
          />

          <span className="note">
            Chấp nhận định dạng pdf, jpeg, png, và dung lượng &#60; 10mb
          </span>
        </div>
      </LevelContentItem>

      <LevelContentItem
        isError={
          emailValidData &&
          emailValidData.code == 'error' &&
          !emailValidData.is_org
            ? true
            : false
        }
      >
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Nhập email cá nhân <span className="required">*</span>
          </span>
        </div>
        <div
          className="value"
          onBlur={() => checkEmailValid(valueInputEmail, true)}
        >
          <Input
            placeholder="Email cá nhân"
            value={valueInputEmail}
            onChange={handleChangeEmail}
            type="email"
          />

          {emailValidData &&
            emailValidData?.message &&
            !emailValidData?.is_org && (
              <span className="error">{emailValidData.message}</span>
            )}
        </div>
      </LevelContentItem>
    </LevelContent>
  );
};
