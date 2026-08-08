import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { initSocket, getSocket } from '../../socket/socket'; // adjust path if needed
import toast from 'react-hot-toast';

function Chat() {
  const user = useSelector((state) => state.user.user);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // ✅ Initialize socket connection on load
  useEffect(() => {
    if (user?._id) {
      const socket = initSocket(user._id);

      // ✅ Listen for incoming messages
      socket.on('receiveMessage', (data) => {
        setMessages((prev) => [...prev, { sender: data.userId, text: data.message }]);
      });

      // Cleanup on unmount
      return () => {
        socket.off('receiveMessage');
      };
    }
  }, [user]);

  // ✅ Send message
  const handleSend = () => {
    const socket = getSocket();
    if (!message.trim()) return;

    const msgData = {
      senderId: user._id,
      receiverId: 'receiver_user_id', // 🔁 Replace this with actual logic
      message: message,
    };

    socket.emit('sendMessage', { messagedata: msgData });

    setMessages((prev) => [...prev, { sender: user._id, text: message }]);
    setMessage('');
  };

  return (
    <><div className="p-4 max-w-xl mx-auto">
          <h2 className="text-xl font-bold mb-4">Chat Page</h2>

          <div className="border rounded p-4 h-80 overflow-y-auto mb-4 bg-gray-50">
              {messages.length === 0 ? (
                  <p className="text-gray-500">No messages yet</p>
              ) : (
                  messages.map((msg, index) => (
                      <div key={index} className={mb - 2} $ {...msg.sender === user._id ? 'text-right' : 'text-left'} />)))}
              <span
                  className={`inline-block px-3 py-2 rounded ${msg.sender === user._id ? 'bg-blue-500 text-white' : 'bg-gray-300 text-black'}`}
              >
                  {msg.text}
              </span>
          </div>
      </div><div className="flex">
              <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 border px-3 py-2 rounded-l"
                  placeholder="Type your message..." />
              <button
                  onClick={handleSend}
                  className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700"
              >
                  Send
              </button>
          </div></> 
  );
}

export default Chat;