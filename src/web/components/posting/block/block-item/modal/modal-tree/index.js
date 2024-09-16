import { Modal } from 'components/common';
import { ModalList } from './style';

const ModalTree = props => {
  const {
    record,
    active,
    setRecord,
    setActive,
    start,
    user,
    userInfo,
    getConfigByFlowID,
    pos,
    setPos,
    setConfig,
    setActiveWarning,
    config,
    setFiles,
    setUploadFor
  } = props;

  if (!start) return null;

  const checkCLoseModal = () => {
    if (Object.keys(config).length > 0) {
      setActive(false);
    } else {
      setActiveWarning(true);
    }
  };

  return (
    <Modal
      isVisible={active}
      onClose={checkCLoseModal}
      mobileFull={true}
      cssBody={`
        max-width: 560px;
      `}
      renderContent={() => {
        return (
          <ModalList
            setActive={setActive}
            start={start}
            record={record}
            setRecord={setRecord}
            user={user}
            userInfo={userInfo}
            pos={pos}
            setPos={setPos}
            getConfigByFlowID={getConfigByFlowID}
            setConfig={setConfig}
            checkCLoseModal={checkCLoseModal}
            setFiles={setFiles}
            setUploadFor={setUploadFor}
          />
        );
      }}
    />
  );
};

export default ModalTree;
