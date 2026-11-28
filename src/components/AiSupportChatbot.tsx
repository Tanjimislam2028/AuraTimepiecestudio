import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Crown, Zap, Cpu, Compass, RotateCcw, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types/watch.ts';

type GeminiModelMode = 'general' | 'fast' | 'complex';

interface ModelInfo {
  id: GeminiModelMode;
  name: string;
  modelCode: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
}

const MODEL_MODES: ModelInfo[] = [
  {
    id: 'general',
    name: 'Horology Advisor',
    modelCode: 'gemini-3.8-flash',
    badge: 'Gemini 3.8 Flash',
    description: 'সাধারণ হরোলজি পরার পরামর্শ, ঘড়ির বৈশিষ্ট্য ও দ্বিভাষিক সহায়তা',
    icon: <Compass className="w-3.5 h-3.5 text-cyan-400" />,
  },
  {
    id: 'fast',
    name: 'Instant Answers',
    modelCode: 'gemini-3.1-flash-lite',
    badge: 'Gemini 3.1 Flash-Lite',
    description: 'দ্রুততম সময়ে ডেলিভারি, মূল্য, স্টক ও সাধারণ জিজ্ঞাসা',
    icon: <Zap className="w-3.5 h-3.5 text-amber-400" />,
  },
  {
    id: 'complex',
    name: 'Deep Expert',
    modelCode: 'gemini-4-argon',
    badge: 'Gemini 4 Argon',
    description: 'জটিল মেকানিক্যাল আর্কিটেকচার, ক্যালিবার বিশ্লেষণ ও তুলনা',
    icon: <Cpu className="w-3.5 h-3.5 text-purple-400" />,
  },
];

const INITIAL_GREETING: ChatMessage = {
  id: 'msg-init',
  sender: 'assistant',
  text: 'আসসালামু আলাইকুম! Greetings from Aura Timepiece Studio. I am Aura Assistant, powered by Gemini AI.\n\nআমি আপনাকে আমাদের অরিজিনাল সুইস ও জাপানিজ ঘড়ির ক্যালিবার, স্যাফায়ার ক্রিস্টাল, ওয়াটারপ্রুফ রেটিং, প্রমো কোড এবং সারা দেশে ক্যাশ অন ডেলিভারি সম্পর্কিত যেকোনো তথ্য দিতে প্রস্তুত। বাংলা বা English যেকোনো ভাষায় প্রশ্ন করতে পারেন!',
  timestamp: 'এইমাত্র',
  modelUsed: 'gemini-3.8-flash',
  chips: [
    '⌚ Seiko VK63 মেকা-কোয়ার্টজ এবং Automatic মুভমেন্টের পার্থক্য কী?',
    '🚚 সারা বাংলাদেশে ডেলিভারি ও প্যাকেট চেক করার নিয়ম কী?',
    '💧 ৩ATM, ৫ATM ও ২০ATM ওয়াটার রেজিস্ট্যান্সের পার্থক্য কী?',
    '🎟️ বর্তমানে কোনো সক্রিয় প্রমো কোড বা মূল্যছাড় আছে?',
    '🔥 ২০২৬ সালে সবচেয়ে জনপ্রিয় টপ-সেলিং ঘড়ি কোনগুলো?',
  ],
};

export const AiSupportChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMode, setSelectedMode] = useState<GeminiModelMode>('general');
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentModelInfo = MODEL_MODES.find((m) => m.id === selectedMode) || MODEL_MODES[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, isOpen, isTyping]);

  const handleClearHistory = () => {
    setMessages([
      {
        ...INITIAL_GREETING,
        id: `msg-${Date.now()}`,
      },
    ]);
    setErrorNotice(null);
  };

  const handleSendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text || isTyping) return;

    setErrorNotice(null);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'এইমাত্র',
    };

    // Update conversation history
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
          })),
          model: currentModelInfo.modelCode,
          taskType: selectedMode,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with ${response.status}`);
      }

      const data = await response.json();
      const botReply: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.text,
        timestamp: 'এইমাত্র',
        modelUsed: data.modelUsed || currentModelInfo.modelCode,
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setErrorNotice('Gemini AI সংযোগে সামান্য সমস্যা হয়েছে। বিকল্প উত্তর প্রদর্শিত হচ্ছে।');

      // Graceful fallback message
      const fallbackReply: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: 'ধন্যবাদ আপনার মেসেজের জন্য! Aura Timepiece Studio-তে প্রতিটি ঘড়ির সাথে ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি ও সারা বাংলাদেশে ১০০% ক্যাশ অন ডেলিভারি (প্যাকেট খুলে চেক করার সুবিধা) রয়েছে। যেকোনো জরুরি প্রশ্ন বা সরাসরি বুকিংয়ের জন্য আমাদের অফিসিয়াল হোয়াটসঅ্যাপে (+8801861321806) ক্লিক করুন।',
        timestamp: 'এইমাত্র',
        modelUsed: 'Fallback Concierge',
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <aside
      aria-label="Aura Assistant Customer Support"
      className="fixed bottom-6 left-6 z-50 flex flex-col items-start"
    >
      {/* Expanded Chat Window */}
      {isOpen && (
        <div className="w-[calc(100vw-3rem)] sm:w-[410px] h-[32rem] rounded-3xl bg-[#091124] border border-cyan-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.85),0_0_40px_-5px_rgba(56,189,248,0.25)] flex flex-col overflow-hidden mb-3.5 animate-fade-in backdrop-blur-xl">
          
          {/* Chat Header */}
          <div className="p-3.5 bg-gradient-to-r from-[#0d1738] via-[#091126] to-[#0d1738] border-b border-cyan-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 shadow-md">
                    <Crown className="w-5 h-5 fill-current" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#091124]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider font-['Outfit',sans-serif]">
                      Aura Assistant
                    </h3>
                    <span className="text-[9px] font-semibold text-cyan-300 bg-cyan-500/20 px-1.5 py-0.2 rounded border border-cyan-500/30">
                      Gemini AI
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Bilingual Luxury Horology Concierge
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearHistory}
                  title="নতুন কথোপকথন শুরু করুন (Reset Chat)"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition-colors"
                  aria-label="Reset chat history"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Close AI chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Model Selector Bar */}
            <div className="mt-2.5 pt-2 border-t border-cyan-500/15 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-slate-400 font-medium">মডেল (Model):</span>
                <button
                  type="button"
                  onClick={() => setShowModeSelector(!showModeSelector)}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 px-2 py-0.5 rounded-lg border border-cyan-500/30 transition-colors"
                >
                  {currentModelInfo.icon}
                  <span>{currentModelInfo.badge}</span>
                </button>
              </div>
              <span className="text-[9px] text-slate-500 font-mono">Multi-Turn History</span>
            </div>

            {/* Model Selection Dropdown Menu */}
            {showModeSelector && (
              <div className="mt-2 p-1.5 rounded-xl bg-[#060c1d] border border-cyan-500/30 space-y-1 text-xs">
                {MODEL_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setSelectedMode(mode.id);
                      setShowModeSelector(false);
                    }}
                    className={`w-full text-left p-2 rounded-lg flex items-start gap-2.5 transition-all ${
                      selectedMode === mode.id
                        ? 'bg-cyan-500/20 border border-cyan-400/40 text-white'
                        : 'hover:bg-slate-800/60 text-slate-300'
                    }`}
                  >
                    <div className="mt-0.5">{mode.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs">{mode.name}</span>
                        <span className="text-[9px] text-cyan-300 font-mono">{mode.badge}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                        {mode.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Messages Container (Scrollable Thread) */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] p-3 rounded-2xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold rounded-br-sm shadow-md'
                      : 'bg-[#0e193c] border border-cyan-500/20 text-slate-200 rounded-bl-sm shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                
                <div className="flex items-center gap-2 text-[9px] text-slate-500 mt-1 px-1">
                  <span>{msg.timestamp}</span>
                  {msg.modelUsed && (
                    <span className="text-cyan-400 font-mono">· {msg.modelUsed}</span>
                  )}
                </div>

                {/* Preset Quick Chips */}
                {msg.chips && msg.chips.length > 0 && (
                  <div className="flex flex-col gap-1.5 mt-2.5 w-full">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      পরামর্শ ও প্রশ্ন (Quick Suggestions):
                    </span>
                    {msg.chips.map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendMessage(chip)}
                        className="text-left px-3 py-1.5 rounded-xl bg-[#0b1535] hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-medium border border-cyan-500/25 hover:border-cyan-400/50 transition-all flex items-center justify-between"
                      >
                        <span className="line-clamp-1">{chip}</span>
                        <Sparkles className="w-3 h-3 text-cyan-400 shrink-0 ml-1.5" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0e193c] text-cyan-300 text-[11px] w-36 border border-cyan-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                <span className="text-[10px] text-slate-400">ভাবছে...</span>
              </div>
            )}

            {errorNotice && (
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorNotice}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-[#070c1e] border-t border-cyan-500/15 flex gap-2">
            <input
              ref={inputRef}
              type="text"
              placeholder="ঘড়ির মেকানিজম বা ডেলিভারি নিয়ে প্রশ্ন লিখুন..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              className="flex-1 px-3.5 py-2.5 bg-[#0c1633] border border-cyan-500/25 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="p-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 text-slate-950 font-bold rounded-xl transition-all shadow-sm"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Widget Trigger strictly at bottom-left */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-[#091124] hover:bg-[#0c1736] border border-cyan-400/40 text-white rounded-2xl shadow-[0_10px_30px_-5px_rgba(0,0,0,0.8),0_0_20px_-3px_rgba(56,189,248,0.4)] transition-all transform hover:scale-105 active:scale-95 group"
        aria-label="Toggle Aura Assistant AI Chat"
      >
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 shadow-sm group-hover:rotate-6 transition-transform">
          <Bot className="w-4 h-4" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[11px] sm:text-xs font-bold text-white tracking-wide uppercase font-['Outfit',sans-serif] flex items-center gap-1">
            <span>Aura AI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="hidden sm:inline text-[10px] text-cyan-300 font-medium">
            AI হরোলজি হেল্প
          </span>
        </div>
      </button>
    </aside>
  );
};
