import { useState, createContext, useEffect, useContext } from "react";
import { io } from "socket.io-client";
import { AuthContext } from "./AuthContext";
import { useNotificationStore } from "../lib/notificationStore";

export const SocketContext = createContext();

export const SocketContextProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);

  const fetchNotifications = useNotificationStore((state) => state.fetch);

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_SOCKET_URL);

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!socket || !currentUser) return;

    socket.emit("newUser", currentUser.id);

    const handleGetMessage = () => {
      fetchNotifications().catch((err) => {
        console.log("Notification update failed:", err);
      });
    };

    socket.on("getMessage", handleGetMessage);

    return () => {
      socket.off("getMessage", handleGetMessage);
    };
  }, [socket, currentUser, fetchNotifications]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
