import React, { useState, useEffect, useContext, useRef } from 'react';
import { io } from 'socket.io-client';
import { Send, X, Loader2 } from 'lucide-react';
import { BASE_URL } from '../../config';
import { authContext } from '../../context/AuthContext';
import { socketContext } from '../../context/SocketContext';
import { toast } from 'react-toastify';

const Chat = ({ appointmentId, receiverId, senderType, onClose, recipientName, status, appointmentDate }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { token, user } = useContext(authContext);
  const { socket, setActiveChatId } = useContext(socketContext);
  const scrollRef = useRef();

  useEffect(() => {
    // Set active chat ID to suppress notifications
    setActiveChatId(appointmentId);
    return () => setActiveChatId(null);
  }, [appointmentId]);

  // Condition checks
  const isApproved = status === 'approved';
  // Check if current time is past the appointment date (end of day)
  const appDate = new Date(appointmentDate);
  // Set expiry to end of that day
  appDate.setHours(23, 59, 59, 999);
  const isExpired = new Date() > appDate;
  
  const canChat = isApproved && !isExpired;

  useEffect(() => {
    fetchMessages();
  }, [appointmentId]);

  useEffect(() => {
     if(socket) {
         socket.on('receiveMessage', (message) => {
             if(message.appointment === appointmentId) {
                 setMessages(prev => [...prev, message]);
             }
         });
     }
     return () => {
         if(socket) socket.off('receiveMessage');
     }
  }, [socket, appointmentId]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/chat/${appointmentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message);
      setMessages(result.data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !canChat) return;

    try {
      const res = await fetch(`${BASE_URL}/chat/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          appointmentId,
          receiverId,
          content: newMessage,
          senderType, // 'Patient' or 'Doctor' (passed from parent)
        }),
      });
      
      const result = await res.json();
      if (!res.ok) throw new Error(result.message);
      
      setMessages([...messages, result.data]);
      setNewMessage('');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="p-4 bg-primaryColor text-white flex justify-between items-center">
          <h3 className="font-bold text-lg">Chat with {recipientName}</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition">
            <X size={20} />
          </button>
        </div>

        {/* Message Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-slate-900 space-y-4">
          {loading ? (
             <div className="flex justify-center py-10">
               <Loader2 className="animate-spin text-primaryColor" />
             </div>
          ) : messages.length === 0 ? (
             <p className="text-center text-gray-500 text-sm mt-10">No messages yet. Start the conversation.</p>
          ) : (
             messages.map((msg, index) => {
                 const isMe = msg.sender.toString() === user._id.toString();
                 return (
                     <div key={index} ref={scrollRef} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                         <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                             isMe 
                             ? 'bg-primaryColor text-white rounded-br-none' 
                             : 'bg-white dark:bg-slate-700 text-headingColor dark:text-slate-200 shadow-sm rounded-bl-none border border-gray-100 dark:border-slate-600'
                         }`}>
                             <p>{msg.content}</p>
                             <span className={`text-[10px] block text-right mt-1 ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                 {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                             </span>
                         </div>
                     </div>
                 )
             })
          )}
          
          {/* Status Message */}
          {!canChat && (
              <div className="text-center p-2 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 text-xs rounded-lg mt-4">
                  {!isApproved ? "Chat unlocks when appointment is approved." : "This chat is closed (appointment completed)."}
              </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={sendMessage} className="p-3 border-t dark:border-slate-700 bg-white dark:bg-slate-800 flex gap-2">
          <input 
            type="text" 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            disabled={!canChat}
            placeholder={canChat ? "Type a message..." : "Chat disabled"}
            className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primaryColor dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm"
          />
          <button 
            type="submit" 
            disabled={!canChat || !newMessage.trim()}
            className="p-2 bg-primaryColor text-white rounded-full disabled:opacity-50 hover:bg-blue-600 transition"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
