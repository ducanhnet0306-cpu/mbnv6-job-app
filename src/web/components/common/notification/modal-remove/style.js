import { storage } from '@/browser/storage';
import { Button, ButtonVariant } from '@/components/common/form';
import { CheckBoxBig, Label } from '@/components/common/form';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import { Constant } from '@/resources';
import { inboxServices } from '@/services';
import { bodyOverflow } from '@/utils/common';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 32px;

  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  padding-top: 20px;

  label {
    font-size: 14px;
    font-weight: 400;
  }
`;

const ButtonWrapper = styled.div`
  width: 100%;
  display: flex;
  margin-top: 16px;

  button {
    cursor: pointer;
    &:first-child {
      margin-right: 10px;
    }
  }
`;

export const ModalContent = props => {
  const { isActive, cancelModal, itemRemove, getHiddenModalStorage, onReload } =
    props;
  const [checked, setChecked] = useState(false);
  const checkboxRef = useRef();

  useEffect(() => {
    if (!isActive) {
      checkboxRef.current.checked = false;
      setChecked(false);
    }
  }, []);

  const handleChange = e => {
    setChecked(e.target.checked);
  };

  const handleClickBack = () => {
    getHiddenModalStorage();
    bodyOverflow(false);
    cancelModal();
  };

  const removeInboxes = async id => {
    checked
      ? storage.setCache(
          Constant.storageKey.hiddenConfirmDeleteInboxModal,
          checked
        )
      : null;
    const resp = await inboxServices.deleteInboxesPrivate(id);

    if (resp.success) {
      toast.success(resp.data.message);
      onReload();
    } else {
      toast.error(resp.error.message);
    }

    getHiddenModalStorage();
    bodyOverflow(false);
    cancelModal();
  };

  return (
    <>
      <ModalHeader label="Xóa thông báo" onClose={cancelModal} isAll={true} />

      <ContentWrapper>
        <p>
          Tin thông báo này này sẽ biến mất khỏi danh sách. Bạn chắc chắn muốn
          xóa tin thông báo này?
        </p>

        <ButtonWrapper>
          <Button
            type="button"
            variant={ButtonVariant.outline}
            onClick={handleClickBack}
          >
            Trở về
          </Button>
          <Button
            type="button"
            variant={ButtonVariant.solidBlue}
            onClick={() => removeInboxes(itemRemove)}
          >
            Xóa
          </Button>
        </ButtonWrapper>

        <CheckboxWrapper>
          <CheckBoxBig
            id="checkedSaveDel"
            type="checkbox"
            onChange={handleChange}
            ref={checkboxRef}
          />
          <Label htmlFor="checkedSaveDel">Không hiện lại lần sau</Label>
        </CheckboxWrapper>
      </ContentWrapper>
    </>
  );
};
