import { Button, ButtonVariant } from '@/components/common/form';
import UploadMultiType from '@/components/common/upload-multi-type';
import Image from 'next/image';
import React, { Fragment, useEffect, useRef, useState } from 'react';

import { Constant } from '@/resources';
import styled, { css } from 'styled-components';
import {
  ErrorSpan,
  FileItemWrapper,
  Spinner,
  UploadFilesContainer,
  UploadFilesWrapper
} from './styled';
import { Controller } from 'react-hook-form';
import { validationsPostings } from '@/utils/validation';
import { uploadService } from '@/services';
import { inputs } from '../../create';

const acceptFile = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpeg'],
  'image/png': ['.png']
};

const StyledUpload = `
  background-color: #ecf6fe;
  border: 1px dashed var(--default) !important;
  border-radius: 4px;
    > span {
    color: var(--default);
    font-size: 14px;
    line-height: 21px;
    font-weight: 700;
  }
`;
const UploadStyled = styled.div`
  height: 72px;
  ${StyledUpload}

  ${props =>
    props?.isError &&
    css`
      background-color: #ffdbde;
      border: 1px dashed var(--text-error) !important;
      > span {
        color: var(--text-error);
      }
    `}
  cursor: pointer;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
`;
const UploadStyledButton = styled(Button)`
  ${StyledUpload}
`;

const UploadFiles = ({
  files,
  setFiles,
  removeFile,
  setError,
  orgData,
  errors,
  item,
  control,
  watch,
  setValue,
  register,
  setLoading
}) => {
  const uploadRef = useRef();

  const handleOpenUpload = () => {
    uploadRef.current.click();
    setLoading(true);
  };

  /**
   * Điều kiện hiển thị button Tải lên
   *  + số file hiện tại phải < 5
   *  + trạng thái của giấy phép phải khác Đang chờ duyệ   t và Đã được duyệt (license_status != 1 và 2)
   */
  const isCanUpload = () => {
    // if (
    //   orgData.license_status != Constant.verify_status_ids.waiting_approved &&
    //   orgData.license_status != Constant.verify_status_ids.approved
    // ) {
    //   return true;
    // } else {
    //   return false;
    // }
    return true;
  };

  useEffect(() => {
    setLoading(checkStatusFiles(files));
  }, [files]);

  const isError = errors[item.name]?.message ? true : false;

  // Kiểm tra status của file upload
  const checkStatusFiles = values => {
    if (values.length === 0) return false;

    return values.some(
      file =>
        file.status === Constant.upload.image.status.waiting ||
        file.status === Constant.upload.image.status.start
    );
  };

  return (
    <UploadFilesContainer>
      <input
        {...register(item.name, {
          required: item.message
        })}
        aria-hidden="true"
        tabIndex={-1}
        className="hidden-input"
        readOnly
      />
      {files.length <= 0 ? (
        <UploadStyled onClick={handleOpenUpload} isError={isError}>
          <Image
            src={
              isError
                ? '/icons/20/upload-icon-error.svg'
                : '/icons/20/upload-icon.svg'
            }
            width={20}
            height={20}
            alt="upload icon"
          />
          <span>Tải lên</span>
        </UploadStyled>
      ) : (
        <UploadFilesWrapper>
          {files.length > 0 &&
            files.map((file, index) => (
              <Fragment key={file.id || index}>
                {file.status !== Constant.upload.image.status.success ? (
                  <Spinner>
                    <div className="block-spinner"></div>
                  </Spinner>
                ) : (
                  <FileItemWrapper>
                    <a href={file.url || '#'} target="_blank">
                      <span className="name"> {file.title}</span>
                    </a>
                    {isCanUpload() && (
                      <Image
                        src="/icons/20/close-icon.svg"
                        alt="remove"
                        width={20}
                        height={20}
                        onClick={() => removeFile(file)}
                      />
                    )}
                  </FileItemWrapper>
                )}
              </Fragment>
            ))}

          {files.length < 5 && isCanUpload() && (
            <UploadStyledButton
              variant={ButtonVariant.default}
              onClick={handleOpenUpload}
              style={{ width: '97px', height: '32px', border: '1px ' }}
            >
              <Image
                src="/icons/20/upload-icon.svg"
                width={20}
                height={20}
                alt="upload icon"
              />
              <span>Tải lên</span>
            </UploadStyledButton>
          )}
        </UploadFilesWrapper>
      )}

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}

      <span className="note">
        Chấp nhận định dạng pdf, jpeg, png, và dung lượng &#60; 4mb
      </span>

      <UploadMultiType
        maxFiles={5}
        size={4}
        files={files}
        setFiles={setFiles}
        ref={uploadRef}
        acceptFile={acceptFile}
        setError={setError}
        orgData={orgData}
        item={item}
        setLoading={setLoading}
      />
    </UploadFilesContainer>
  );
};

export default UploadFiles;
