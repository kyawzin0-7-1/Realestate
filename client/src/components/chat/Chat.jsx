import { useContext, useState, useEffect, useRef } from "react";
import "./chat.scss";
import { AuthContext } from "../../context/AuthContext";
import apiRequest from "../../lib/apiRequest";
import { format } from "timeago.js";
import { SocketContext } from "../../context/SocketContext";
import { useNotificationStore } from "../../lib/notificationStore";

function Chat({ chats: initialChats, initialChatId }) {
  const [chat, setChat] = useState(null);
  const [chats, setChats] = useState(initialChats);

  const { currentUser } = useContext(AuthContext);
  const { socket } = useContext(SocketContext);

  const messageEndRef = useRef(null);
  const chatRef = useRef(null);

  const decrease = useNotificationStore((state) => state.decrease);

  useEffect(() => {
    chatRef.current = chat;
  }, [chat]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chat?.messages]);

  const handleOpenChat = async (id, receiver) => {
    try {
      const selectedChat = chats.find((item) => item.id === id);

      const wasUnread =
        selectedChat && !selectedChat.seenBy.includes(currentUser.id);

      const res = await apiRequest("/chats/" + id);

      // အရင်က unread ဖြစ်နေမှ notification လျှော့မယ်။
      if (wasUnread) {
        decrease();
      }

      setChats((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                seenBy: [...new Set([...item.seenBy, currentUser.id])],
              }
            : item,
        ),
      );

      setChat({
        ...res.data,
        receiver,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const openedInitialChat = useRef(null);

  useEffect(() => {
    if (!initialChatId) return;

    if (openedInitialChat.current === initialChatId) return;

    const targetChat = chats.find((item) => item.id === initialChatId);

    if (targetChat) {
      openedInitialChat.current = initialChatId;
      handleOpenChat(targetChat.id, targetChat.receiver);
    }
  }, [initialChatId, chats]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const text = formData.get("text");

    if (!text?.trim() || !chat) return;

    try {
      const res = await apiRequest.post("/messages/" + chat.id, {
        text,
      });

      setChat((prev) => ({
        ...prev,
        messages: [...prev.messages, res.data],
      }));

      setChats((prev) =>
        prev.map((item) =>
          item.id === chat.id
            ? {
                ...item,
                lastMessage: text,
                seenBy: [currentUser.id],
              }
            : item,
        ),
      );

      e.target.reset();

      socket.emit("sendMessage", {
        receiverId: chat.receiver.id,
        data: res.data,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!socket || !currentUser) return;

    const handleGetMessage = async (data) => {
      const activeChat = chatRef.current;

      const isActiveChat = activeChat?.id === data.chatId;

      setChats((prev) =>
        prev.map((item) =>
          item.id === data.chatId
            ? {
                ...item,
                lastMessage: data.text,
                seenBy: isActiveChat
                  ? [...new Set([...item.seenBy, currentUser.id])]
                  : item.seenBy.filter((id) => id !== currentUser.id),
              }
            : item,
        ),
      );

      if (isActiveChat) {
        setChat((prev) => ({
          ...prev,
          messages: [...prev.messages, data],
        }));

        try {
          await apiRequest.put("/chats/read/" + data.chatId);
        } catch (err) {
          console.log(err);
        }
      }
    };

    socket.on("getMessage", handleGetMessage);

    return () => {
      socket.off("getMessage", handleGetMessage);
    };
  }, [socket, currentUser]);

  return (
    <div className="chat">
      <div className="messages">
        <h1>Messages</h1>

        {chats.map((c) => (
          <div
            className="message"
            key={c.id}
            style={{
              backgroundColor:
                c.seenBy.includes(currentUser.id) || chat?.id === c.id
                  ? "white"
                  : "#fecd514e",
            }}
            onClick={() => handleOpenChat(c.id, c.receiver)}
          >
            <img src={c.receiver?.avatar || "/noavatar.png"} alt="" />

            <span>{c.receiver?.username}</span>
            <p>{c.lastMessage}</p>
          </div>
        ))}
      </div>

      {chat && (
        <div className="chatBox">
          <div className="top">
            <div className="user">
              <img src={chat.receiver.avatar || "/noavatar.png"} alt="" />
              {chat.receiver.username}
            </div>

            <span className="close" onClick={() => setChat(null)}>
              X
            </span>
          </div>

          <div className="center">
            {chat.messages.map((message) => (
              <div
                className="chatMessage"
                style={{
                  alignSelf:
                    message.userId === currentUser.id
                      ? "flex-end"
                      : "flex-start",
                  textAlign:
                    message.userId === currentUser.id ? "end" : "start",
                }}
                key={message.id}
              >
                <p>{message.text}</p>
                <span>{format(message.created)}</span>
              </div>
            ))}

            <div ref={messageEndRef}></div>
          </div>

          <form onSubmit={handleSubmit} className="bottom">
            <textarea name="text"></textarea>
            <button>Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Chat;
