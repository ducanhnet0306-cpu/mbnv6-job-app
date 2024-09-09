import { Loading, ModalContent } from './style';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { bodyOverflow } from '@/utils/common';
import { useEffect } from 'react';

const ModalList = props => {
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

  useEffect(() => {
    if (active) {
      bodyOverflow(active);
      return () => bodyOverflow(false);
    }
  }, [active]);

  const isLagerModal = options?.length >= 10 ?? false;
  return (
    <>
      <Popup
        open={active}
        scrollBody={isLagerModal ? true : false}
        onClose={() => setActive(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        height={isMobile ? '100%' : isLagerModal ? '640px' : '500px'}
        headerConfig={{ title: item.label }}
        isSubModal
        width="480px"
        body={
          <>
            {modalLoading ? (
              <Loading>
                <div className="block-spinner" />
              </Loading>
            ) : (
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
            )}
          </>
        }
      />
    </>
  );
};

export default ModalList;
