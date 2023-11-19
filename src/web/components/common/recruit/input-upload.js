import { Constant } from '@/resources';
import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { ReactSortable } from 'react-sortablejs';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import {
  ImageUploaded,
  InputWrapper,
  SatisfiedRequired,
  UploadImage
} from './style';
import loadImage from 'blueimp-load-image';
import { dataURItoBlob } from '@/utils/common';
import { uploadAWSService } from '@/services';

const UploadImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    width: 100%
  `}
`;

const ImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;

  > div {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
  }

  ${device.down.md`
    margin-left: 4px;
  `}
`;

const Label = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

export const InputUpload = props => {
  const { item, setValue, getValues, watch } = props;

  const [files, setFiles] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [firstRender, setFirstRender] = useState(true);

  const isMulti = item.maxFile > 1;

  const value = getValues(item.name);

  /** Effects */

  useEffect(() => {
    if (value) {
      setFiles(prev => [
        ...prev,
        { url: value, status: Constant.upload.image.status.success }
      ]);
    }
  }, [value]);

  useEffect(() => {
    if (!firstRender) {
      if (files) {
        const uploadFiles = files.filter(
          f => f.status === Constant.upload.image.status.success
        );

        if (!isMulti) {
          setValue(item.name, uploadFiles[0]?.url || '');
        }
      }
    } else {
      setFirstRender(true);
    }
  }, [files]);

  return (
    <InputWrapper>
      <Upload
        files={files}
        setFiles={setFiles}
        label={item.label}
        tip={item.tip}
        maxFile={item.maxFile}
        disableBtn={disabled}
        setDisableBtn={setDisabled}
      />

      {item.satisfiedRequired && <SatisfiedRequired />}
    </InputWrapper>
  );
};

const Upload = props => {
  const { label, tip, setFiles, files, disableBtn, setDisableBtn, maxFile } =
    props;

  const maxSize = 30 * 1024 * 1024;

  const [updateFor, setUpdateFor] = useState(null);

  //** Effects */
  useEffect(() => {
    checkingFileChange();
  }, [files]);

  //** Functions */
  const onDrop = useCallback((acceptedFile, rejectFile) => {
    acceptedFile.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = theFile => {
        const image = new Image();
        image.src = theFile.target.result;
        image.onload = () => {
          loadImage(
            reader.result,
            function (img) {
              setFiles(prevState => [
                ...prevState,
                {
                  // id: index + Math.random(),
                  file: img.toDataURL(),
                  url: '',
                  status: Constant.upload.image.status.waiting
                }
              ]);
            },
            { maxWidth: 800, maxHeight: 800, canvas: true }
          );
          // setDisableBtn(true);
        };
      };

      reader.readAsDataURL(file);
    });

    if (rejectFile.length > 0) {
      let listFileLarge = rejectFile.filter(
        item => item.errors[0].code == 'file-too-large'
      );
      listFileLarge.forEach(ele => {
        toast.error(`Ảnh ${ele.file.name} đã vượt quá 30MB`);
      });

      let manyFile = rejectFile.some(
        item => item.errors[0].code == 'too-many-file'
      );
      if (manyFile) {
        toast.error(`Đã vượt quá 30 ảnh`);
      }
    }
  });

  const handleRemoveImage = async (item, e) => {
    e.stopPropagation();

    if (
      item.status == Constant.upload.image.status.error ||
      item.status == Constant.upload.image.status.waiting
    ) {
      setFiles(currentFile => {
        return currentFile.filter(file => file != item);
      });
    } else {
      //const resp = await mediaServices.deleteMediaById(item.id);

      //if (resp.success) {
      setFiles(currentFile => {
        return currentFile.filter(file => file != item);
      });
      // } else {
      //   toast.error(resp.message);
      // }
    }
  };

  const handleEditImage = (item, e) => {
    e.stopPropagation();

    //setImageEdit({ ...item });
    //setIsActive(true);
  };

  const updateFileStatus = (index, status) => {
    let fileTemp = [...files];
    if (fileTemp[index]) {
      fileTemp[index].status = status;
      setFiles(fileTemp);
    }
  };

  const uploadSuccess = (data, index, filesUpdate) => {
    filesUpdate[index] = {
      url: data.url,
      status: Constant.upload.image.status.success,
      rotateNumber: 0
    };
    setDisableBtn(false);
    setFiles([...filesUpdate]);
  };

  const uploadAWS = async (fileImage, index, filesUpdate) => {
    if (fileImage) {
      updateFileStatus(index, Constant.upload.image.status.start);
      const formData = new FormData();
      formData.append('file', fileImage);
      const resp = await uploadAWSService.uploadAvatar(formData);
      if (resp.success && resp.data.success) {
        //await uploadMedias(resp.data, index, filesUpdate);
        uploadSuccess(resp.data, index, filesUpdate);
      } else {
        updateFileStatus(index, Constant.upload.image.status.error);
        setDisableBtn(false);
      }
    }
  };

  const checkingFileChange = async () => {
    clearTimeout(updateFor);
    setUpdateFor(
      setTimeout(() => {
        const fileTemp = [...files];
        fileTemp.forEach(async (value, index) => {
          if (value.status == Constant.upload.image.status.waiting) {
            setDisableBtn(true);
            const imgBlob = dataURItoBlob(value.file);
            await uploadAWS(imgBlob, index, fileTemp);
          }
        });
        setFiles(fileTemp);
      }, [3000])
    );
  };

  return (
    <>
      <UploadImageWrapper>
        {label && <Label>{label}</Label>}
        {files?.length > 0 ? (
          <ImageWrapper>
            <ReactSortable
              setList={setFiles}
              list={files}
              handle={'.image-ondrag'}
            >
              {files.map((item, index) => {
                return (
                  <Fragment key={item.id}>
                    <ImageUploaded
                      data={item}
                      removeImage={handleRemoveImage}
                      editImage={handleEditImage}
                      disableBtn={disableBtn}
                    />
                  </Fragment>
                );
              })}
            </ReactSortable>
          </ImageWrapper>
        ) : (
          <UploadImage
            onDrop={onDrop}
            maxFiles={maxFile}
            maxSize={maxSize}
            sizeMin={false}
            title="Tải ảnh lên"
          />
        )}
      </UploadImageWrapper>
    </>
  );
};
