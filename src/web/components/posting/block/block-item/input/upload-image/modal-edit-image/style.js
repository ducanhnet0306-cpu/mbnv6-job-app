import { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import Cropper from 'react-cropper';
import { Resources } from 'resources';
import { Button, ButtonVariant } from 'components/common/form';
import { toast } from 'react-toastify';
import 'cropperjs/dist/cropper.css';
import { mediaServices } from '@/services';

/* Modal Content */
const ModalContentWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 12px 10px;
  height: 100%;
`;
const Content = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 12px 10px;
  background-color: var(--cement-darkest);
  border-radius: 8px;
  height: 100%;
`;

const CropperWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;

  .cropper-view-box {
    display: none;
  }
  .cropper-modal {
    opacity: 0;
  }
`;

const GroupBtnAction = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 12px;
  padding: 12px 0px;
`;

export const ModalContent = props => {
  const { isActive, setImageEdit, imageEdit, setFiles, files, setIsActive } =
    props;
  const [spinner, setSpinner] = useState(false);
  const [cropper, setCropper] = useState();

  const cropperRef = useRef();

  useEffect(() => {
    if (!isActive) {
      setImageEdit(null);
    }
  }, [isActive]);

  const returnRotate = url => {
    let splitObject = url.split('/');
    let rotateNum = 0;
    splitObject.forEach(element => {
      if (element.startsWith('rotate')) {
        rotateNum = element.slice(6);
      }
    });
    return rotateNum;
  };

  const rotateClick = () => {
    let rotateNumber = returnRotate(imageEdit.thumb_url);
    if (!imageEdit.rotateNumber) {
      imageEdit.rotateNumber = parseFloat(rotateNumber);
    }
    cropperRef.current?.cropper.rotate(90);
    imageEdit.rotateNumber =
      imageEdit.rotateNumber < 3 ? imageEdit.rotateNumber + 1 : 0;
    setImageEdit(imageEdit);
  };
  const handleSave = async () => {
    if (typeof cropper !== 'undefined') {
      setSpinner(true);
      const resp = await mediaServices.putRotate(imageEdit.id, {
        id: imageEdit.id,
        rotate: imageEdit.rotateNumber
      });
      if (resp.success) {
        const objIndex = files.findIndex(item => item.id == imageEdit.id);
        const updatedObj = {
          ...files[objIndex],
          url: resp.data.url,
          thumb_url: resp.data.thumb_url,
          rotateNumber: imageEdit.rotateNumber
        };
        const updatedProjects = [
          ...files.slice(0, objIndex),
          updatedObj,
          ...files.slice(objIndex + 1)
        ];
        setFiles(updatedProjects);
        toast.success(resp.data.message);
        setIsActive(false);
      } else {
        toast.error(resp.error.message);
        setIsActive(false);
      }
      setSpinner(false);
    }
  };

  return (
    <ModalContentWrapper>
      {/* <CropperStyle /> */}
      <Content>
        <CropperWrapper>
          <Cropper
            ref={cropperRef}
            style={{ height: '380px', width: '100%' }}
            zoomTo={0}
            initialAspectRatio={1}
            src={imageEdit.url}
            viewMode={1}
            background={false}
            responsive={true}
            checkOrientation={false}
            autoCropArea={1}
            onInitialized={instance => {
              setCropper(instance);
            }}
            guides={false}
            center={false}
            cropBoxMovable={false}
            cropBoxResizable={false}
            zoomOnWheel={false}
            mouseWheelZoom={false}
            allowMouseWheelZoom={false}
            dragMode="none"
          />
          <GroupBtnAction>
            <Button
              type="button"
              variant={ButtonVariant.outline}
              onClick={rotateClick}
            >
              <img
                src={`${Resources.icon.staticUrl}/icons/lineal-primary.svg`}
                alt=""
              />
              <span>Xoay hình</span>
            </Button>
            <Button
              type="button"
              variant={ButtonVariant.solidBlue}
              onClick={handleSave}
              spinner={spinner}
            >
              <span>Lưu</span>
            </Button>
          </GroupBtnAction>
        </CropperWrapper>
      </Content>
    </ModalContentWrapper>
  );
};
