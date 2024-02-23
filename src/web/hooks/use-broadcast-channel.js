import { isBrowser } from '@/utils/common';
import { useCallback, useEffect, useState } from 'react';

const useBroadcastChannel = (channelName, onMessageReceived) => {
  const [channel] = useState(() =>
    isBrowser ? new BroadcastChannel(channelName) : null
  );

  useEffect(() => {
    if (channel) {
      channel.onmessage = event => {
        if (onMessageReceived) onMessageReceived(event.data);
      };

      return () => {
        channel.close();
      };
    }
  }, [channel]);

  const postMessage = useCallback(msg => {
    channel?.postMessage(msg);
  });

  return { postMessage };
};

export default useBroadcastChannel;
