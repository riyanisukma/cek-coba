import React, { useState } from 'react';
import { ChevronLeft, ArrowUp, Send } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

export const MessagesApp: React.FC = () => {
  const [activeChat, setActiveChat] = useState<string | null>('sarah');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'them',
      text: 'Hey! Are we still meeting up for coffee around 3pm today?',
      time: '2:14 PM',
    },
    {
      id: 'm2',
      sender: 'me',
      text: 'Yes absolutely! At the corner café near the park?',
      time: '2:16 PM',
    },
    {
      id: 'm3',
      sender: 'them',
      text: 'Perfect! See you there. I brought the prototypes too!',
      time: '2:18 PM',
    },
  ]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      text: inputText.trim(),
      time: 'Just now',
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulate friendly reply
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'them',
        text: 'Sounds great! Looking forward to catching up 😊',
        time: 'Just now',
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 1200);
  };

  return (
    <div className="absolute inset-0 z-40 bg-neutral-950 text-white flex flex-col justify-between pt-14 pb-10 select-none">
      {/* Top Header */}
      <div className="px-4 pb-3 flex items-center justify-between border-b border-neutral-800 bg-neutral-900/60 backdrop-blur-md">
        <button
          onClick={() => setActiveChat(null)}
          className="flex items-center text-blue-400 text-sm font-medium"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Messages</span>
        </button>

        <div className="flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center font-bold text-xs text-white">
            SJ
          </div>
          <span className="text-xs font-semibold mt-0.5">Sarah Jenkins</span>
        </div>

        <div className="w-8" />
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        <div className="text-center">
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
            iMessage · Today 2:14 PM
          </span>
        </div>

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                m.sender === 'me'
                  ? 'bg-blue-500 text-white rounded-br-xs shadow-md'
                  : 'bg-neutral-800 text-neutral-100 rounded-bl-xs'
              }`}
            >
              {m.text}
            </div>
            <span className="text-[9px] text-neutral-500 mt-0.5 px-1">{m.time}</span>
          </div>
        ))}
      </div>

      {/* Input row */}
      <div className="px-4 pt-2">
        <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-full px-4 py-2 shadow-lg">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="iMessage"
            className="bg-transparent border-none text-sm text-white outline-none w-full placeholder:text-neutral-500"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              inputText.trim() ? 'bg-blue-500 text-white scale-105' : 'bg-neutral-800 text-neutral-600'
            }`}
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
