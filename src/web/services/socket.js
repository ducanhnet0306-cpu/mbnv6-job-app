import { io } from 'socket.io-client';
const socketUrl = process.env.NEXT_PUBLIC_WEBSOCKET;
console.log('socketUrl', socketUrl);

const socket = () =>
  new io(socketUrl, {
    autoConnect: false,
    withCredentials: true,
    transports: ['polling', 'websocket']
  });

export default socket;
