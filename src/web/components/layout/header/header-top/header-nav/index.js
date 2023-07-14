import dynamic from 'next/dynamic'

const HeadNavDynamic = dynamic(() => import('./head-nav.js'), { ssr: false })
 
const HeadNavBlock = (props) => {
  const {
    listMenuAuth,
    useLogout,
    menuListItem,
    isActiveLogout,
    setActiveLogout,
    inboxes,
    spinner,
    isCanShowNoData,
    authorized,
    dispatchInboxesPrivate,
    onClickRouter,
    self
  } = props;

  return ( 
    <HeadNavDynamic 
      listMenuAuth={listMenuAuth}
      useLogout={useLogout}
      menuListItem={menuListItem}
      isActiveLogout={isActiveLogout}
      setActiveLogout={setActiveLogout}
      inboxes={inboxes}
      spinner={spinner}
      isCanShowNoData={isCanShowNoData}
      authorized={authorized}
      dispatchInboxesPrivate={dispatchInboxesPrivate}
      onClickRouter={onClickRouter}
      self={self}
    />
  )
}

export default HeadNavBlock
