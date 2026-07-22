import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot, User } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

interface ConciergeChatProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMenuItem?: (id: string) => void;
}

export const ConciergeChat: React.FC<ConciergeChatProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Greetings. I am Chaupati’s Riverfront AI Concierge. How may I assist your culinary journey today? I can recommend wine pairings, answer dietary inquiries, or guide you through our signature 24K gold dishes.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const quickPrompts = [
    'Recommend a Wine Pairing',
    'What are your Vegetarian Signatures?',
    'Tell me about Truffle Dal Bukhara',
    'How do I book a Private Sunset Excursion?'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');

    // Generate intelligent responses
    setTimeout(() => {
      let aiResponseText = "Our culinary team is devoted to perfection. Allow me to assist with your reservation or dish selection.";

      const lower = query.toLowerCase();
      if (lower.includes('wine') || lower.includes('pairing') || lower.includes('drink')) {
        aiResponseText = "For our Heritage Lamb Rack, our Sommelier recommends a bottle of Château Margaux Grand Cru 2015. For seafood like Saffron Lobster, a chilled Meursault Premier Cru 2019 creates exquisite balance.";
      } else if (lower.includes('veg') || lower.includes('vegetarian')) {
        aiResponseText = "Our vegetarian masterpieces include the Truffle Dal Bukhara (slow-cooked 36 hours over charcoal with white truffle oil), Edible Charcoal Paneer, Deconstructed Litti Chokha, and Himalayan Morel Risotto.";
      } else if (lower.includes('dal') || lower.includes('bukhara') || lower.includes('truffle')) {
        const item = MENU_ITEMS.find((m) => m.id === 'item-1');
        aiResponseText = `The ${item?.name} is priced at ${item?.price}. ${item?.heritageNote}`;
      } else if (lower.includes('excursion') || lower.includes('boat') || lower.includes('river') || lower.includes('private')) {
        aiResponseText = "We offer twilight river cruises on our handcrafted teak wood boats, complete with vintage champagne and private dining decks for up to 40 guests. You can inquire via our Reservations page!";
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 800);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#131313]/95 backdrop-blur-2xl border-l border-[#ecc246]/20 shadow-2xl flex flex-col justify-between animate-slide-left">
      {/* Header */}
      <div className="p-6 border-b border-[#99907b]/20 flex items-center justify-between glass-panel">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#ecc246]/20 border border-[#ecc246] flex items-center justify-center text-[#ecc246]">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-serif-luxury text-lg text-[#e5e2e1]">Chaupati Concierge</h3>
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#aeceba] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#aeceba] animate-ping" />
              Live Sommelier & Culinary AI
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-[#d1c5af] hover:text-[#ecc246] transition-colors p-2 rounded-full glass-card"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs ${
                msg.sender === 'user'
                  ? 'bg-[#ecc246] text-[#241a00]'
                  : 'bg-[#201f1f] border border-[#ecc246]/40 text-[#ecc246]'
              }`}
            >
              {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>

            <div
              className={`max-w-[80%] p-4 rounded-2xl text-xs font-sans leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#ecc246] text-[#241a00] font-medium rounded-tr-none'
                  : 'glass-card text-[#e5e2e1] rounded-tl-none border border-[#99907b]/20'
              }`}
            >
              <p>{msg.text}</p>
              <span
                className={`text-[9px] block mt-1 ${
                  msg.sender === 'user' ? 'text-[#3d2e00]/80 text-right' : 'text-[#d1c5af]/60'
                }`}
              >
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="p-4 border-t border-[#99907b]/10 bg-[#1c1b1b]/50">
        <span className="font-sans text-[10px] uppercase tracking-widest text-[#ecc246] block mb-2">
          Suggested Inquiries
        </span>
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="text-[10px] font-sans text-[#d1c5af] hover:text-[#ecc246] border border-[#99907b]/30 hover:border-[#ecc246]/60 rounded-full px-3 py-1 bg-[#201f1f]/60 transition-all text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-4 border-t border-[#99907b]/20 glass-panel flex items-center gap-2"
      >
        <input
          type="text"
          placeholder="Ask our concierge..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
        />
        <button
          type="submit"
          className="p-3 bg-[#ecc246] text-[#241a00] rounded-xl hover:bg-[#ffe08e] transition-colors"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};
