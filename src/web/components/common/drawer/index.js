import { useEffect, useRef } from 'react';
import { DrawerBackdrop, DrawerContainer, DrawerHeader } from './style';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { bodyOverflow } from '@/utils/common';

const Drawer = ({ open, onClose, children }) => {
  const ref = useRef();

  useEffect(() => {
    bodyOverflow(open);
    return () => bodyOverflow(false);
  }, [open]);

  useOnClickOutside(ref, () => {
    if (open) {
      onClose();
    }
  });

  return (
    <>
      <DrawerBackdrop className={open ? 'open' : ''} />

      <DrawerContainer ref={ref} className={open ? 'open' : ''}>
        <DrawerHeader>
          <button type="button" className="close" onClick={onClose} />
        </DrawerHeader>

        {children}
      </DrawerContainer>
    </>
  );
};

export { Drawer };
export default Drawer;
