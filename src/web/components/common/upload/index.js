import React, { Fragment, useCallback } from 'react';
import { ImageWrapper, Label, Tips, UploadImageWrapper } from './style';
import UploadImage from './upload-image';
import loadImage from 'blueimp-load-image';
import { Constant } from '@/resources';
import { toast } from 'react-toastify';
import { ReactSortable } from 'react-sortablejs';

export const TypeUpload = props => {
  const {
    label,
    tips,
    onChange,
    setFiles,
    files,
    disableBtn,
    setDisableBtn,
    maxFile
  } = props;

  const maxSize = 31457280; //30Mb

  /** Effects */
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
                  id: index + Math.random(),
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

  const handleRemoveImage = () => {};
  const handleEditImage = () => {};

  return (
    <>
      <UploadImageWrapper>
        {/* <Label>{label}</Label> */}
        <Label>Hình ảnh đại diện</Label>
        {/* <Tips>
          {tips}
        </Tips> */}
        <Tips>
          Hồ sơ có ảnh đại diện thật có tỉ lệ được chọn cao hơn so với các hồ sơ
          khác. Bạn có thể bỏ qua bước này
        </Tips>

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
                      handleRemoveImage={handleRemoveImage}
                      handleEditImage={handleEditImage}
                      disableBtn={disableBtn}
                    />

                    {files.length < maxFile && files.length == index + 1 && (
                      <UploadImage
                        onDrop={onDrop}
                        maxFile={maxFile}
                        maxSize={maxSize}
                      />
                    )}
                  </Fragment>
                );
              })}
            </ReactSortable>
          </ImageWrapper>
        ) : (
          <UploadImage onDrop={onDrop} maxFile={maxFile} maxSize={maxSize} />
        )}
      </UploadImageWrapper>
    </>
  );
};
