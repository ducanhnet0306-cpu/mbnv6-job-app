import { useRef, useState } from 'react';
import { Content, DividerUpload, StepUploadButtonWrapper } from '../style';
import { UploadAvatar } from '../upload-avatar';
import { Button, ButtonVariant } from '@/components/common/form';

const UploadStep = ({ watch, setValue, input, onNext, control }) => {
  const uploadInput = input.items[0];
  const avatar = watch(uploadInput.name, '');

  const ref = useRef();

  const [modalCropAvatar, setModalCropAvatar] = useState(false);

  const onIgnore = () => {
    setValue(uploadInput.name, '');
    onNext();
  };

  const handleModalUpload = () => {
    setModalCropAvatar(!modalCropAvatar);
  };

  return (
    <>
      <Content>
        <h3 className="label">{input.label}</h3>
        <p className="tip-upload">{input.tip}</p>

        <UploadAvatar
          setValue={setValue}
          name={uploadInput.name}
          ref={ref}
          control={control}
          modalCropAvatar={modalCropAvatar}
          handleModalUpload={handleModalUpload}
        />
      </Content>

      <DividerUpload />

      <StepUploadButtonWrapper>
        {avatar ? (
          <Button onClick={onNext} variant={ButtonVariant.solidBlue}>
            Tiếp tục
          </Button>
        ) : (
          <Button onClick={handleModalUpload} variant={ButtonVariant.solidBlue}>
            Thêm ảnh đại diện
          </Button>
        )}

        <Button onClick={onIgnore} variant={ButtonVariant.ghost}>
          Bỏ qua, tôi sẽ làm sau
        </Button>
      </StepUploadButtonWrapper>
    </>
  );
};

export default UploadStep;
