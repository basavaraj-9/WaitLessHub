import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

const SOCKET_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const s = io(SOCKET_URL, {
      transports: ['websocket']
    });
    setSocket(s);

    s.on('token_generated', (payload) => {
      console.log('Token generated', payload);
    });
    s.on('token_called', (payload) => {
      console.log('Token called', payload);
    });
    s.on('queue_updated', (payload) => {
      console.log('Queue updated', payload);
    });
    s.on('doctor_status_updated', (payload) => {
      console.log('Doctor status updated', payload);
    });

    return () => {
      s.off('token_generated');
      s.off('token_called');
      s.off('queue_updated');
      s.off('doctor_status_updated');
      s.disconnect();
    };
  }, []);

  return <SocketContext.Provider value={{ socket }}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);

