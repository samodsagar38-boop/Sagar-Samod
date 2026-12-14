import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Message, Product, User } from '../types';

interface ChatModalProps {
  currentUser: User;
  onClose: () => void;
  initialProduct?: Product | null;
}

export const ChatModal: React.FC<ChatModalProps> = ({ currentUser, onClose, initialProduct }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [activeProductId, setActiveProductId] = useState<string | null>(initialProduct?.id || null);

  useEffect(() => {
    fetchMessages();
  }, [currentUser.id]);

  const fetchMessages = async () => {
    try {
      const res = await fetch(`/api/messages?userId=${currentUser.id}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: activeProductId || 'prod_1',
          buyerId: currentUser.id,
          sellerId: 'usr_1',
          senderId: currentUser.id,
          text: inputText
        })
      });
      if (res.ok) {
        setInputText('');
        fetchMessages();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full h-[80vh] flex flex-col shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-emerald-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold">Nepal ReMarket Live Chat</h3>
              <p className="text-xs text-emerald-300">Secure Peer-to-Peer Messaging</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
          {messages.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-40" />
              <p>No messages yet. Start a conversation with a seller!</p>
            </div>
          ) : (
            messages.map((m) => {
              const isMe = m.senderId === currentUser.id;
              return (
                <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs sm:max-w-md rounded-2xl px-4 py-3 text-sm shadow-sm ${
                    isMe ? 'bg-emerald-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                  }`}>
                    <p>{m.text}</p>
                    {m.offerAmount && (
                      <div className={`mt-2 p-2 rounded-lg text-xs font-bold ${isMe ? 'bg-emerald-700 text-white' : 'bg-emerald-50 text-emerald-800'}`}>
                        🏷️ Offer Amount: Rs. {m.offerAmount.toLocaleString('en-IN')}
                      </div>
                    )}
                    <span className={`block text-[10px] mt-1 text-right ${isMe ? 'text-emerald-200' : 'text-gray-400'}`}>
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-200 flex items-center gap-2">
          <input 
            type="text"
            placeholder="Type your message or negotiation..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
          />
          <button 
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl shadow transition"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>

      </div>
    </div>
  );
};
