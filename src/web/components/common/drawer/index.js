import { useEffect, useRef, useState } from 'react';
import { DrawerBackdrop, DrawerContainer, DrawerHeader } from './style';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { bodyOverflow } from '@/utils/common';

const Drawer = ({ open, onClose, children }) => {
  const ref = useRef();

  const [animating, setAnimation] = useState(false);

  useEffect(() => {
    bodyOverflow(open);
    return () => bodyOverflow(false);
  }, [open]);

  useOnClickOutside(ref, () => {
    if (open) {
      onCloseWithAnimation();
    }
  });

  const onCloseWithAnimation = () => {
    setAnimation(true);
    onClose();

    setTimeout(() => {
      setAnimation(false);
    }, 500);
  };

  const getClassName = () => {
    let className = open ? 'open' : 'closed';

    if (animating) {
      className += ' animating';
    }

    return className;
  };

  return (
    <>
      <DrawerBackdrop className={open ? 'open' : ''} />

      <DrawerContainer ref={ref} className={getClassName()}>
        <DrawerHeader>
          <button
            type="button"
            className="close"
            onClick={onCloseWithAnimation}
          />
        </DrawerHeader>

        {children}
      </DrawerContainer>
    </>
  );
};

export { Drawer };
export default Drawer;
