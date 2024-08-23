import { Fragment, useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import loadImage from 'blueimp-load-image';
import { toast } from 'react-toastify';
import { ReactSortable } from 'react-sortablejs';

import { Constant, Resources } from 'resources';

import { dataURItoBlob } from 'utils/common';
import { device } from 'styles/break-points';
import UploadImage from './upload-image';
import ImageUpload from './upload-image/image-upload';
import ModalEditImage from './upload-image/modal-edit-image';

import { mediaServices, uploadAWSService } from '@/services';

const StepUploadImgWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 24px;
  gap: 12px;
  .title {
    font-weight: 700;
    font-size: 14px;
    color: #454749;
    span {
      color: #c8152b;
    }
  }
  .content {
    font-weight: 400;
    font-size: 12px;
    line-height: 20px;
    color: #454749;
    margin-bottom: 16px;
  }
  ${device.down.lg`
    width: 100%;
    p {
      text-align: left;
      padding-top: 0px;
      font-size: 14px;
      color: var(--cement-darker);
    }
  `}
`;

const SuggestUploadImage = styled.div`
  border-radius: 8px;
  background-color: var(--rug-lightest);
  border: 1px solid var(--rug-lighter);
  padding: 10px 20px 20px 20px;
  margin-top: 20px;
  p {
    text-align: inherit;
    padding: 0px;
    color: var(--rug-default);
    font-size: 14px;
    font-weight: 700;
    margin-top: 10px;
  }
  ul {
    list-style-type: '- ';
    padding-left: 8px;
    li {
      font-size: 14px;
      color: var(--cement-darker);
    }
  }
  .image-wrapper {
    list-style: none;
    padding-left: 0;
    display: flex;
    margin-top: 10px;
    img {
      width: 144px;
      height: 100px;
      object-fit: cover;
      margin-right: 16px;
      ${device.down.lg`
        width: 90px;
        height: 58px;
      `}
    }
  }
`;

export const ImageUploadWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  padding-top: 8px;
  > div {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    padding-top: 8px;
  }
  ${device.down.md`
    margin-left: 4px;
  `}
`;

const ImagePreviewBlock = styled.div`
  width: 99px;
  height: 99px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  position: relative;
  overflow: hidden;
  margin-right: 6px;
  margin-bottom: 10px;
  flex: 0 1 calc(20% - 6px);
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  ${device.down.md`
    flex: 0 calc(33.333% - 7px);
  `}
`;

export const ImageNumberWrapper = styled.div`
  display: flex;
  justify-content: start;
  margin-top: 12px;
  p {
    padding: 0px;
    color: var(--cement-dark);
    font-size: 14px;
  }
`;

// Slider

const SlideWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 14px 0px;
`;

const SlideHead = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  p {
    font-size: 14px;
    &:first-child {
      font-weight: 700;
    }
    &:last-child {
      color: var(--default);
      cursor: pointer;
    }
  }
`;

const Error = styled.span`
  display: ${props => (props.show ? 'block' : 'none')};
  font-size: 12px;
  color: #bf1d28;
`;

export const InputMedia = props => {
  const {
    item,
    files,
    setFiles,
    isPreview,
    backToEdit,
    disableBtn,
    setDisableBtn,
    showRequiredUpload,
    setFinalFiles,
    setUploadFor,
    uploadFor,
    record
  } = props;

  const maxFile = 30;
  const maxSize = 31457280; // 30MB

  const [imageEdit, setImageEdit] = useState(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    checkingFileChange();
  }, [files]);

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
          setDisableBtn(true);
        };
      };
      reader.readAsDataURL(file);
    });

    if (rejectFile.length > 0) {
      let listFileLarge = rejectFile.filter(
        item => item.errors[0].code == 'file-too-large'
      );
      listFileLarge.forEach(element => {
        toast.error(`Ảnh ${element.file.name} đã vượt quá 30MB.`);
      });

      let isManyFile = rejectFile.some(
        item => item.errors[0].code == 'too-many-files'
      );
      if (isManyFile) {
        toast.error(`Đã vượt quá ${maxFile} ảnh.`);
      }
    }
  }, []);

  const handleRemoveImage = async (item, e) => {
    e.stopPropagation();
    if (files.length == 1) {
      setFinalFiles([]);
    }
    if (
      item.status == Constant.upload.image.status.error ||
      item.status == Constant.upload.image.status.waiting
    ) {
      setFiles(curr => {
        return curr.filter(file => file !== item);
      });
    } else {
      const resp = await mediaServices.deleteMediaById(item.id);
      if (resp.success) {
        setFiles(curr => {
          return curr.filter(file => file !== item);
        });
      } else {
        toast.error(resp.error.message);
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
      toast.error(resp.error.message);
    }
  };

  const uploadAWS = async (fileImage, index, filesUpdate) => {
    if (fileImage) {
      updateFileStatus(index, Constant.upload.image.status.start);
      const formData = new FormData();
      formData.append('file', fileImage);
      const res = await uploadAWSService.uploadImg(formData);
      if (res.success) {
        await uploadMedias(res.data, index, filesUpdate);
      } else {
        updateFileStatus(index, Constant.upload.image.status.error);
      }
    }
  };

  const checkingFileChange = async () => {
    clearTimeout(uploadFor);
    setUploadFor(
      setTimeout(() => {
        const filesTemp = [...files];
        filesTemp.forEach(async (value, index) => {
          if (value.status == Constant.upload.image.status.waiting) {
            setDisableBtn(true);
            const imgBlob = dataURItoBlob(value.file);
            await uploadAWS(imgBlob, index, filesTemp);
          }
        });
        setFiles(filesTemp);
      }, 3000)
    );
  };

  return (
    <>
      {!isPreview ? (
        <>
          <StepUploadImgWrapper id={Constant.posting.images}>
            <p className="title">
              {item?.label ? item.label : 'Hình ảnh '}
              {item.is_required && <span>*</span>}
            </p>
            {/* <p className="content">
              Nhấp vào ô phía dưới để tải lên hình ảnh,
              <br />
              bạn có thể tải lên tối đa {maxFile} ảnh, mỗi ảnh tối đa 6MB.
            </p> */}
            {files.length > 0 ? (
              <>
                <ImageUploadWrapper>
                  <ReactSortable
                    list={files}
                    setList={setFiles}
                    handle={'.image-ondrag'}
                  >
                    {files.map((item, index) => {
                      return (
                        <Fragment key={item.id}>
                          <ImageUpload
                            key={index}
                            data={item}
                            removeImage={handleRemoveImage}
                            editImage={handleEditImage}
                            disableBtn={disableBtn}
                            showFirst={index == 0}
                          />
                          {files.length < maxFile &&
                            files.length == index + 1 && (
                              <UploadImage
                                maxFile={maxFile}
                                maxSize={maxSize}
                                sizeMin={true}
                                onDrop={onDrop}
                                filesLength={files.length}
                                disableBtn={disableBtn}
                                showRequiredUpload={showRequiredUpload}
                              />
                            )}
                        </Fragment>
                      );
                    })}
                  </ReactSortable>
                </ImageUploadWrapper>
                <ImageNumberWrapper>
                  <p>
                    Tổng {files.length}/{maxFile} hình
                  </p>
                </ImageNumberWrapper>
              </>
            ) : (
              <UploadImage
                maxFile={maxFile}
                maxSize={maxSize}
                sizeMin={false}
                onDrop={onDrop}
                filesLength={files && files.length}
                disableBtn={disableBtn}
                showRequiredUpload={showRequiredUpload}
              />
            )}
            {item.is_required && files.length == 0 && (
              <Error show={showRequiredUpload}>
                Bạn cần tải lên ít nhất một ảnh
              </Error>
            )}
            {/* <SuggestUploadImage>
              <p>Gợi ý</p>
              <ul>
                <li>
                  Đăng tải ảnh thật là cách tăng độ tin cậy để dễ dàng giao dịch
                </li>
                <li>
                  Hình ảnh chất lượng được hơn 98% khách hàng coi là yếu tố quan
                  trọng nhất khi xem tin
                </li>
              </ul>
              <p>Hình ảnh minh họa</p>
              <ul className="image-wrapper">
                {listImage.map((item, index) => {
                  return (
                    <li key={index}>
                      <img
                        src={`${Resources.images.staticUrl}/images/post/description/${item}.jpg`}
                        alt=""
                      />
                    </li>
                  );
                })}
              </ul>
            </SuggestUploadImage> */}
          </StepUploadImgWrapper>
          {imageEdit && (
            <ModalEditImage
              isActive={isActive}
              setIsActive={setIsActive}
              imageEdit={imageEdit}
              setImageEdit={setImageEdit}
              files={files}
              setFiles={setFiles}
            />
          )}
        </>
      ) : (
        <SlideWrapper>
          <SlideHead>
            <p>Hình ảnh ({files.length}/30)</p>
            <p onClick={() => backToEdit(item)}>Chỉnh sửa</p>
          </SlideHead>
          <ImageUploadWrapper>
            {files.map((item, index) => {
              return (
                <ImagePreviewBlock key={index}>
                  <img src={item.url} alt="" />
                </ImagePreviewBlock>
              );
            })}
          </ImageUploadWrapper>
        </SlideWrapper>
      )}
    </>
  );
};
