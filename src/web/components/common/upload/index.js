import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { ImageWrapper, Label, Tips, UploadImageWrapper } from './style';
import UploadImage from './upload-image';
import loadImage from 'blueimp-load-image';
import { Constant } from '@/resources';
import { toast } from 'react-toastify';
import { ReactSortable } from 'react-sortablejs';
import { mediaServices } from '@/services/media-services';
import ImageUploaded from './image-uploaded';
import { dataURItoBlob } from '@/utils/common';
import { uploadAWSService } from '@/services/upload-aws-service';
import { storage } from '@/browser/storage';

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

  const [imageEdit, setImageEdit] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [updateFor, setUpdateFor] = useState(null);

  /** Effects */
  useEffect(() => {
    checkingFileChange();
  }, [files]);

  useEffect(() => {
    storage.setCache(
      'token',
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMTI4Q0JDLUhTMjU2IiwidHlwIjoiSldUIn0..ZFd5zJb0Tq7oECtr0DFTSw.JVYoDMjXfPgvvsUyOh9ErIvQcEHQX8co0qDw4xi3cfsLaYlZ8KhemOwG5gcImUzgnmztrj2n0RV7POT3nfFPi2mhbe6xvMn9aPDVAbbx4o79uxAMl_AGKQf9FkmafVR4OM0t2lJx4iUX2ZN7g5mhRVomCb_kIOBFaRy5nDYRgdYxLwSSOopXmPynH4x6cjc9vTpWbBeyKTJbzvCcaVnEVcXT_eIXu-FmlN5Zj40HNObeFm8QIRrA-sCGTsSMkNo3LEEVuejl7KqI7nV-yMInjOKOuBT9h5xft-iRU6MDyB6wAtQ0YMu39Iseim79iexoDq26DhZnwxfoMaIqKYGjCtenLqkeOY9cQnuGPHHOku1QxbaXXHUp1iRaVgDiXlX0IPAHItKcJiVlarceTTFLcSlA36p7pO3hiBb31V2v6cP5pJz4-P5K1WJwi5JIYZ8NA1PB126ocry-Dp0vFX5G8VppDECgRBnDgHadBIpGlvbojJKlJaUceDWsnQIt5Ja_rdJfKX54C49DYPFH0-wZZyH-WnNvA0UoSFXvrqJBq6yZ5FaFtLg-S-ygMHLmdWCQHm4x3kOzIa9meC81ATwqVOxvJ9WO3rTWv3cRyHPVTTqaerHdev7DxZbphonFzDB5yT17TUlWYeYCQSdiEDEzbFoKfjSz_mYyRJTIvFnpSi-sGzJ-PMDNhZ5gqcobV-pD.LoXf1suQ_RNzwEH0Z18fog'
    );
  }, []);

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
      const resp = await mediaServices.deleteMediaById(item.id);

      if (resp.success) {
        setFiles(currentFile => {
          return currentFile.filter(file => file != item);
        });
      } else {
        toast.error(resp.message);
      }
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

  const uploadMedias = async (data, index, filesUpdate) => {
    const resp = await mediaServices.postMedia({
      ...data,
      refer_type_id: 1,
      media_type: 1
    });

    if (resp.success) {
      filesUpdate[index] = {
        id: resp.data.id,
        url: resp.data.url,
        thumb_url: resp.data.thumb_url,
        status: Constant.upload.image.status.success,
        rotateNumber: 0
      };
      setDisableBtn(false);
      setFiles([...filesUpdate]);
    } else {
      updateFileStatus(index, Constant.upload.image.status.error);
      setDisableBtn(false);
      toast.error(resp.message);
    }
  };

  const uploadAWS = async (fileImage, index, filesUpdate) => {
    if (fileImage) {
      updateFileStatus(index, Constant.upload.image.status.start);
      const formData = new FormData();
      formData.append('file', fileImage);
      const resp = await uploadAWSService.uploadAWSImg(formData);
      if (resp.success) {
        await uploadMedias(resp.data, index, filesUpdate);
      } else {
        updateFileStatus(index, Constant.upload.image.status.error);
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
                      removeImage={handleRemoveImage}
                      editImage={handleEditImage}
                      disableBtn={disableBtn}
                    />

                    {files.length < maxFile && files.length == index + 1 && (
                      <UploadImage
                        onDrop={onDrop}
                        maxFile={maxFile}
                        maxSize={maxSize}
                        sizeMin={true}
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
            maxFile={maxFile}
            maxSize={maxSize}
            sizeMin={false}
          />
        )}
      </UploadImageWrapper>
    </>
  );
};
