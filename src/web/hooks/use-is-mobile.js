import { DeviceWidth } from '@/utils/const';
import { useWindowSize } from './use-window-size';

export const useIsMobile = () => {
  const size = useWindowSize();
  return size.width < DeviceWidth.Mobile;
};
