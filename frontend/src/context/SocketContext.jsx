import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { authContext } from './AuthContext';
import { toast } from 'react-toastify';
import { BASE_URL } from '../config';

export const socketContext = createContext();

export const SocketContextProvider = ({ children }) => {
  const { user, token } = useContext(authContext);
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000'); 
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (socket && user && token) {
      socket.emit('join', user._id);

      // Fetch initial notifications
      const fetchNotifications = async () => {
        try {
          const res = await fetch(`${BASE_URL}/notifications`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const result = await res.json();
          if (res.ok) {
            setNotifications(result.data);
          }
        } catch (err) {
          console.error('Error fetching notifications:', err);
        }
      };

      fetchNotifications();

      socket.on('notification', (data) => {
        // Suppress toast if chat is active for this appointment
        if (data.type === 'CHAT_MESSAGE' && data.data?.appointmentId === activeChatId) {
          // Still add to list so badge/dropdown updates, but no toast
          setNotifications((prev) => [data, ...prev]);
          return;
        }

        toast.info(data.message, {
          position: "top-right",
          autoClose: 5000,
        });
        setNotifications((prev) => [data, ...prev]);
      });
    }

    return () => {
      if (socket) {
        socket.off('notification');
      }
    };
  }, [socket, user, activeChatId]);

  return (
    <socketContext.Provider value={{ socket, notifications, setNotifications, activeChatId, setActiveChatId }}>
      {children}
    </socketContext.Provider>
  );
};
