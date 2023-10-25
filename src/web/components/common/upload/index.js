import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { ImageWrapper, Label, Tips, UploadImageWrapper } from './style';
import UploadImage from './upload-image';
import loadImage from 'blueimp-load-image';
import { Constant } from '@/resources';
import { toast } from 'react-toastify';
import { ReactSortable } from 'react-sortablejs';
import ImageUploaded from './image-uploaded';
import { dataURItoBlob } from '@/utils/common';
import { mediaServices, uploadAWSService } from '@/services';

/** Upload with `react-hook-form`. */
export const UploadWithRHF = React.forwardRef((props, ref) => {
  const { label, name, tip, maxFile, setValue } = props;
  const [disabled, setDisabled] = useState(false);

  const [files, setFiles] = useState([]);

  const isMulti = maxFile > 1;

  useEffect(() => {
    if (files) {
      const uploadedFiles = files.filter(
        f => f.status === Constant.upload.image.status.success
      );
      if (isMulti) {
      } else {
        setValue(name, uploadedFiles[0]?.url || '');
      }
    }
  }, [files]);

  return (
    <>
      <Upload
        files={files}
        setFiles={setFiles}
        label={label}
        tip={tip}
        maxFile={maxFile}
        disableBtn={disabled}
        setDisableBtn={setDisabled}
        ref={ref}
      />
    </>
  );
});

UploadWithRHF.displayName = 'UploadWithRHF';

export const Upload = React.forwardRef((props, ref) => {
  const { label, tip, setFiles, files, disableBtn, setDisableBtn, maxFile } =
    props;
  const maxSize = 30 * 1024 * 1024; // 31457280; //30Mb

  const [imageEdit, setImageEdit] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [updateFor, setUpdateFor] = useState(null);

  /** Effects */
  useEffect(() => {
    checkingFileChange();
  }, [files]);

  /** Functions */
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

    setImageEdit({ ...item });
    setIsActive(true);
  };

  const updateFileStatus = (index, status) => {
    let fileTemp = [...files];
    if (fileTemp[index]) {
      fileTemp[index].status = status;
      setFiles(fileTemp);
    }
  };

  // const uploadMedias = async (data, index, filesUpdate) => {
  //   const resp = await mediaServices.postMedia({
  //     ...data,
  //     refer_type_id: 1,
  //     media_type: 1
  //   });

  //   if (resp.success) {
  //     filesUpdate[index] = {
  //       id: resp.data.id,
  //       url: resp.data.url,
  //       thumb_url: resp.data.thumb_url,
  //       status: Constant.upload.image.status.success,
  //       rotateNumber: 0
  //     };
  //     setDisableBtn(false);
  //     setFiles([...filesUpdate]);
  //   } else {
  //     updateFileStatus(index, Constant.upload.image.status.error);
  //     setDisableBtn(false);
  //     toast.error(resp.message);
  //   }
  // };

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
        {tip && <Tips>{tip}</Tips>}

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

                    {files.length < maxFile && files.length == index + 1 && (
                      <UploadImage
                        onDrop={onDrop}
                        maxFiles={maxFile}
                        maxSize={maxSize}
                        sizeMin={true}
                        ref={ref}
                      />
                    )}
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
            ref={ref}
          />
        )}
      </UploadImageWrapper>
    </>
  );
});

Upload.displayName = 'Upload';

export default Upload;
