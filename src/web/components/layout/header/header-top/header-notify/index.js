import { useEffect, useState } from 'react'
import { Resources } from 'resources'
import { HeaderNotifyWrapper, HeaderNotifyReadMore, SpinnerWrapper } from './style'
// import ModalRemoveNotify from 'components/account/notification/modal-remove';
// import { NoNotify, NotifyItem } from 'components/account/notification/style';
import { useRouter } from 'next/router';
import { storage } from 'browser/storage';

const HeaderNotify = (props) => {
  const { inboxes, dispatchInboxesPrivate, isCanShowNoData, spinner, handleClickNotify } = props;

  const [activeModal, setActiveModal] = useState(false);
  const [hiddenModal, setHiddenModal] = useState(false);
  const [itemRemove, setItemRemove] = useState();
  const router = useRouter()

  useEffect(() => {
    getHiddenModalStorage();
  }, [])

  const getHiddenModalStorage = () => {
    setHiddenModal(storage.getCache("hidden_confirm_delete_inboxes"));
  }
  const listItem = inboxes.items?.map((item, index) => {
    return <></>
    // return (
    //   <NotifyItem
    //     key={index}
    //     item={item}
    //     setActiveModal={setActiveModal}
    //     setItemRemove={setItemRemove}
    //     hiddenModal={hiddenModal}
    //     dispatchInboxesPrivate={dispatchInboxesPrivate}
    //     handleClickNotify={handleClickNotify}
    //   />
    // )
  })

  return (
    <>
      {spinner &&  <SpinnerWrapper className='block-spinner' />}
      <HeaderNotifyWrapper>
        {inboxes.items?.length > 0 &&
          <>
            {listItem}
            {
              inboxes.is_view_more ?
                <HeaderNotifyReadMore>
                  <p onClick={() => router.push(Resources.pages.accountNotification)}>Xem thêm</p>
                </HeaderNotifyReadMore>
              : null
            }
          </>
        }
        {/* {isCanShowNoData && !spinner && inboxes.items?.length == 0 && <NoNotify />} */}
      </HeaderNotifyWrapper>
      {/* {!hiddenModal &&
        <ModalRemoveNotify
          isActive={activeModal}
          setIsActive={setActiveModal}
          itemRemove={itemRemove}
          dispatchInboxesPrivate={dispatchInboxesPrivate}
          getHiddenModalStorage={getHiddenModalStorage}
        />
      } */}
    </>
  )
}

export default HeaderNotify
