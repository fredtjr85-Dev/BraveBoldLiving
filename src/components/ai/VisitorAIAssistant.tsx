import React, { useState, useRef, useEffect } from 'react';
import { AIService } from '../../services/aiService';
import { ChatMessage } from '../../types';
import { BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI } from '../../assets/braveLogoData';
import {
  Sparkles,
  X,
  Send,
  Heart,
  Shield,
  BookOpen,
  User,
  RefreshCw
} from 'lucide-react';

interface VisitorAIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_PROMPTS = [
  "How to manage a Crohn's flare-up?",
  "What is Hidradenitis Suppurativa (HS)?",
  "Where can I find encouragement today?",
  "Are there financial grants for biologics/medications?",
  "I am feeling discouraged today, pray with me."
];

export const VisitorAIAssistant: React.FC<VisitorAIAssistantProps> = ({
  isOpen,
  onClose
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello and welcome! 💛 I am your **Brave Guide AI Companion**.\n\nWhether you are managing **Crohn’s, IBS, Hidradenitis Suppurativa (HS)**, looking for **resource information**, needing prayer and encouragement, or exploring **Brave Bold Living stories and events**, I'm here to support you.\n\nHow can I walk alongside you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'autoimmune' | 'faith' | 'general'>('autoimmune');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages
        .filter(m => m.role !== 'system')
        .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const response = await AIService.generateVisitorResponse(query, history, mode);

      const assistantMsg: ChatMessage = {
        id: 'resp-' + Date.now(),
        role: 'assistant',
        content: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex flex-col sm:w-[450px] sm:h-[630px] bg-white sm:rounded-3xl shadow-2xl border border-brave-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-brave-950 via-brave-900 to-stone-950 p-4 text-white flex items-center justify-between shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white p-0.5 border border-brave-300 flex items-center justify-center shadow-glow-teal overflow-hidden">
            <img
              src={BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI}
              alt="Brave Guide AI"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-serif font-bold text-base text-white">Brave Guide AI</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-sunshine-500/20 text-sunshine-300 font-bold border border-sunshine-400/30">
                Faith & Health
              </span>
            </div>
            <p className="text-[11px] text-brave-200">Autoimmune Navigator & Community Companion</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 text-stone-300 hover:text-white rounded-full hover:bg-stone-800 transition-colors"
          aria-label="Close Assistant"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mode Selector Tabs */}
      <div className="bg-brave-50 p-1.5 flex gap-1 border-b border-brave-100 text-xs font-semibold shrink-0">
        <button
          onClick={() => setMode('autoimmune')}
          className={`flex-1 py-1.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            mode === 'autoimmune' ? 'bg-white text-brave-900 shadow-sm border border-brave-200' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Shield className="w-3.5 h-3.5 text-brave-600" />
          <span>Autoimmune</span>
        </button>
        <button
          onClick={() => setMode('faith')}
          className={`flex-1 py-1.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            mode === 'faith' ? 'bg-white text-brave-900 shadow-sm border border-brave-200' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Heart className="w-3.5 h-3.5 text-sunshine-600 fill-sunshine-500" />
          <span>Faith & Hope</span>
        </button>
        <button
          onClick={() => setMode('general')}
          className={`flex-1 py-1.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            mode === 'general' ? 'bg-white text-brave-900 shadow-sm border border-brave-200' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-brave-600" />
          <span>General</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f8fbfb]">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.role === 'user'
                  ? 'bg-brave-700 text-white'
                  : 'bg-gradient-to-tr from-sunshine-500 to-brave-700 text-white shadow'
              }`}
            >
              {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-brave-800 text-white rounded-tr-none'
                  : 'bg-white text-stone-800 border border-brave-100 rounded-tl-none prose prose-stone prose-xs'
              }`}
            >
              <div className="whitespace-pre-line">{msg.content}</div>
              <div
                className={`text-[10px] mt-1 text-right ${
                  msg.role === 'user' ? 'text-brave-200' : 'text-stone-400'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-stone-500 text-xs py-2 px-3 bg-white rounded-2xl border border-brave-100 w-fit">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-brave-600" />
            <span>Brave Guide is reflecting...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts Pill Bar */}
      <div className="px-3 py-2 bg-brave-50/70 border-t border-brave-100 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        {PRESET_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-brave-200 hover:border-brave-400 hover:bg-brave-100 text-stone-700 hover:text-brave-900 shrink-0 transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-brave-100 shrink-0">
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about Crohn's, HS, IBS, grants, prayers..."
            className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brave-400 text-stone-900 placeholder-stone-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 disabled:opacity-50 text-white shadow-md transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[10px] text-stone-400 text-center mt-2 leading-tight">
          💛 <em>Supportive guidance only. Consult your gastroenterologist/physician for medical diagnosis.</em>
        </p>
      </div>
    </div>
  );
};
