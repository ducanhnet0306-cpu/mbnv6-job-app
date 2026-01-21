import { PopupType } from '@/components/common';
import { ModalContent } from './style';
import { useAppContext } from '@/context';
import Popup from '@/components/common/popup';
import { Button, ButtonVariant } from '@/components/common/form';

const ModalMultiCheckBox = props => {
  const {
    active,
    setActive,
    options,
    record,
    setRecord,
    item,
    setValue,
    config,
    modalLoading,
    clearErrors,
    setModalLoading,
    dataListAPI,
    setDataListAPI
  } = props;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <Popup
      open={active}
      scrollBody
      onClose={() => setActive(false)}
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      height={isMobile ? '100%' : '560px'}
      headerConfig={{ title: item.label }}
      isSubModal
      width="480px"
      body={
        <ModalContent
          options={options}
          setActive={setActive}
          record={record}
          setRecord={setRecord}
          item={item}
          setValue={setValue}
          config={config}
          modalLoading={modalLoading}
          clearErrors={clearErrors}
          setModalLoading={setModalLoading}
          dataListAPI={dataListAPI}
          setDataListAPI={setDataListAPI}
        />
      }
      footer={
        <Button
          variant={ButtonVariant.solidBlue}
          onClick={() => setActive(false)}
        >
          Áp dụng
        </Button>
      }
    />
  );
};

export default ModalMultiCheckBox;
