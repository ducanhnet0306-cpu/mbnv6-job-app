import { Modal } from 'components/common';
import { ModalContent } from './style';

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

  return (
    <Modal
      isVisible={active}
      onClose={() => setActive(false)}
      mobileFull={true}
      cssBody={`
        max-width: 560px;
      `}
      renderContent={() => {
        return (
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
        );
      }}
    />
  );
};

export default ModalMultiCheckBox;
