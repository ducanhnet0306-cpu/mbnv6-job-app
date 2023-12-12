import { io } from 'socket.io-client';

const socket = () =>
  new io(process.env.NEXT_PUBLIC_WEBSOCKET, {
    autoConnect: false,
    withCredentials: true,
    transports: ['polling', 'websocket']
  });

export default socket;
