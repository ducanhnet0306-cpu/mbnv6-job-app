import styled from 'styled-components';
import UploadFiles from '../upload-files';
import { device } from '@/styles/break-points';
import { Constant } from '@/resources';
import Image from 'next/image';

export const Input = styled.input`
  width: 100%;
  height: 40px;
  box-sizing: border-box;
  outline: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;

  &::placeholder {
    color: #b1b3b5;
    font-size: inherit;
  }

  &:disabled {
    color: #b1b3b5;
    background-color: #ecedef;
    cursor: not-allowed;
  }
  &:read-only {
    background-color: var(--cement-lightest);
    cursor: not-allowed;
  }
  &:focus {
    border: 1px solid var(--rug-light);
  }
  border: 1px solid #dddde3;
  &[aria-invalid='true'],
  &[aria-valid='false'] {
    border: 1px solid var(--state-negative);
  }
  ${device.down.lg`
    font-size: 14px;
  `}
`;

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

export const VerifyErrorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 16px;
  background-color: #ffe9e9;
  max-width: 492px;
  margin: 0 24px;

  ${device.down.md`
    margin: 0 12px;
  `}
`;

export const VerifyErrorTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    letter-spacing: 0.0025em;
    color: #000000;
  }
`;

export const VerifyErrorContent = styled.div`
  display: flex;
  flex-direction: column;

  ul {
    list-style-position: inside;
    margin-left: 8px;
    li {
      font-size: 15px;
      line-height: 22.5px;
      letter-spacing: 0.0025em;
      color: #000000;
    }
  }
`;

export const Level = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: ${props => (props.isActive ? 'var(--default)' : '#808089')};
  width: 127px;
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid
    ${props => (props.isActive ? 'var(--default)' : '#ffffff')};
  transition: all ease-out 0.25s;
  white-space: nowrap;
`;

export const LevelWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 24px;

  ${device.down.md`
    margin: 0 12px;
  `}

  > button {
    &::after {
      top: auto !important;
      left: auto !important;
      right: auto !important;
      bottom: auto !important;
    }
  }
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
    height: 30px;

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
    border-left: 1px solid #b1b3b5;
    padding: 12px 20px 16px 12px;
    margin-left: 3px;
    display: flex;
    gap: 4px;
    flex-direction: column;
    position: relative;
    max-width: 512px;

    .suffix {
      position: absolute;
      top: 22px;
      right: 25px;
      cursor: pointer;
    }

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
      border: 1px solid ${props => (props.isError ? '#BF1D28' : '#b1b3b5')};
      padding-right: 36px !important;
    }

    .error {
      font-size: 12px;
      line-height: 18px;
      color: #bf1d28;
      white-space: pre-wrap;
    }

    .re-send {
      font-size: 12px;
      line-height: 18px;
      color: var(--default);
      cursor: pointer;
      width: fit-content;
    }
  }
`;

export const Loading = styled.div`
  position: absolute;
  top: 50%;
  left: 45%;
  transform: translate(-50%, -45%);
  z-index: 10;
`;

export const BadgeStatus = styled.div`
  background-color: ${props => props.bgColor};
  border-radius: 16px;
  padding: 4px 8px;
  width: fit-content;
  font-size: 12px;
  line-height: 18px;
`;

export const LevelComponent = ({
  valueInputEmail,
  setValueInputEmail,
  emailConfig = { required: true },
  files,
  setFiles,
  emailData = {},
  setEmailData,
  errorMessageUpload,
  setErrorMessageUpload,
  data = {},
  handleReSendEmail,
  onSetFileDeleted,
  deleteMediasById
}) => {
  const handleChangeEmail = e => {
    setValueInputEmail(e.target.value);
    setEmailData(null);
  };

  const handleRemoveFile = file => {
    const fileDeletedClient = files.filter(f => f.id != file.id);
    // Check nếu file tồn tại trong attachments api trả về thì sẽ không xóa liền
    // Ngược lại sẽ xóa ngay lập tức
    const newFile = data.attachments?.find(a => a.id == file.id);
    if (newFile) {
      onSetFileDeleted(file);
    } else {
      deleteMediasById(file.id);
    }
    setFiles(fileDeletedClient);
  };

  const clearValueInput = () => {
    setValueInputEmail('');
    setEmailData(null);
  };

  const findLicenseStatus = Constant.verify_status.find(
    a => a.id == data.license_status
  );

  const personalEmailStatus = Constant.verify_status.find(
    e => e.id == data.email_status
  );

  // Xử lý so sánh files hiện tại và files được api trả về
  // Nếu return true thì sẽ hiện status
  // Ngược lại sẽ ẩn status
  const compareFiles = () => {
    if (files.length > 0 && data.attachments) {
      return data.attachments.every(a => {
        return files.some(f => f.id == a.id);
      });
    } else {
      return false;
    }
  };

  /**
   * Điều kiện để hiện text Gửi lại link xác thực
   *  + có email api trả về
   *  + email hiện tại = email api trả về
   *  + email_status = 3
   */
  const isShowTextLink = () => {
    if (
      data.email &&
      data.email?.value &&
      data.email?.value === valueInputEmail.toLowerCase() &&
      data.email_status != Constant.verify_status_ids.verified
    ) {
      return true;
    } else {
      return false;
    }
  };

  /**
   * Điều kiện để có thể chỉnh sửa
   *  + có email
   *  + email_status phải > 0
   *  + trạng thái phải khác Đã xác thực (email_status != 5)
   */
  const isCanEdit = () => {
    if (
      valueInputEmail &&
      data.email_status > 0 &&
      data.email_status != Constant.verify_status_ids.verified
    ) {
      return true;
    } else {
      return false;
    }
  };

  /**
   * Điều kiện để hiện trạng thái
   *  + email hiện tại trùng với email api trả về
   *  + email_status phải > 0
   */
  const isShowStatus = () => {
    if (
      valueInputEmail.toLowerCase() === data.email?.value &&
      data.email_status
    ) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <LevelContent>
      <LevelContentItem>
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Giấy phép kinh doanh <span className="required">*</span>
          </span>
          {compareFiles() && data.license_status ? (
            <BadgeStatus bgColor={findLicenseStatus.bgColor}>
              {findLicenseStatus.name}
            </BadgeStatus>
          ) : (
            <></>
          )}
        </div>
        <div className="value">
          <UploadFiles
            files={files}
            setFiles={setFiles}
            removeFile={handleRemoveFile}
            setError={setErrorMessageUpload}
            orgData={data}
          />

          {errorMessageUpload && (
            <span className="error">{errorMessageUpload}</span>
          )}

          <span className="note">
            Chấp nhận định dạng pdf, jpeg, png, và dung lượng &#60; 4mb
          </span>
        </div>
      </LevelContentItem>

      <LevelContentItem
        isError={emailData && emailData?.code == 'error' ? true : false}
      >
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Nhập email cá nhân
            {emailConfig?.required && <span className="required"> *</span>}
          </span>
          {isShowStatus() ? (
            <BadgeStatus bgColor={personalEmailStatus.bgColor}>
              {personalEmailStatus.name}
            </BadgeStatus>
          ) : (
            <></>
          )}
        </div>
        <div className="value">
          <Input
            placeholder="Email cá nhân"
            value={valueInputEmail}
            onChange={handleChangeEmail}
            type="email"
            disabled={data.email_status == Constant.verify_status_ids.verified}
          />

          {isCanEdit() && (
            <span className="suffix" onClick={clearValueInput}>
              <Image src="/icons/x-button.svg" width={20} height={20} alt="" />
            </span>
          )}

          {emailData && emailData?.message && (
            <span className="error">{emailData.message}</span>
          )}

          {isShowTextLink() && (
            <div
              onClick={() =>
                handleReSendEmail(data.email?.value, data.email?.key)
              }
              className="re-send"
            >
              Gửi lại link xác thực
            </div>
          )}
        </div>
      </LevelContentItem>
    </LevelContent>
  );
};
