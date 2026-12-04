import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Crown, RotateCcw, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types/watch.ts';

const INITIAL_GREETING: ChatMessage = {
  id: 'msg-init',
  sender: 'assistant',
  text: 'আসসালামু আলাইকুম! অরা টাইমপিস স্টুডিওতে স্বাগতম। আমি আপনার হরোলজি ওয়াচ অ্যাসিস্ট্যান্ট।\n\nঘড়ির মুভমেন্ট (Automatic vs Meca-Quartz), স্যাফায়ার গ্লাস, ওয়াটার রেজিস্ট্যান্স, প্রমো কোড বা ডেলিভারি সম্পর্কে যেকোনো প্রশ্ন বাংলা বা ইংরেজিতে করতে পারেন।',
  timestamp: 'এইমাত্র',
  chips: [
    '⌚ Seiko VK63 ও Automatic মুভমেন্টের পার্থক্য কী?',
    '🚚 সারা বাংলাদেশে ডেলিভারি চার্জ ও সময় কত?',
    '💧 ১০ATM ও ২০ATM ওয়াটার রেজিস্ট্যান্স মানে কী?',
    '🎟️ সক্রিয় প্রমো কোড কী আছে?',
  ],
};

export const AiSupportChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [messages, isOpen, isTyping]);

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
          taskType: 'general',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now() + 1}`,
          sender: 'assistant',
          text: data.text,
          timestamp: 'এইমাত্র',
        },
      ]);
    } catch {
      setErrorNotice('তাৎক্ষণিক হরোলজি কনসিয়ার্জ উত্তর প্রদর্শিত হচ্ছে।');
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now() + 1}`,
          sender: 'assistant',
          text: 'অরা টাইমপিস স্টুডিওর প্রতিটি ঘড়ির সাথে ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সুবিধা রয়েছে। যেকোনো সহায়তার জন্য +8801861321806 নম্বরে কল বা হোয়াটসঅ্যাপ করুন।',
          timestamp: 'এইমাত্র',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <aside
      aria-label="AURA AI Horology Help"
      className="fixed bottom-5 left-5 z-50 flex flex-col items-start"
    >
      {isOpen && (
        <div
          className="aura-card w-[calc(100vw-2.5rem)] sm:w-[390px] h-[30rem] rounded-3xl flex flex-col overflow-hidden mb-3 animate-fade-in"
          style={{ borderColor: 'var(--theme-accent-35)' }}
        >
          {/* Header */}
          <div
            className="p-3.5 border-b flex items-center justify-between"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--theme-accent)',
                  color: 'var(--theme-btn-text)',
                }}
              >
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <h3
                  className="text-xs font-extrabold uppercase tracking-wider font-['Outfit',sans-serif]"
                  style={{ color: 'var(--theme-text)' }}
                >
                  AURA AI · AI Horology Help
                </h3>
                <p className="text-[10px]" style={{ color: 'var(--theme-text-muted)' }}>
                  Luxury Watch Concierge (Bangla & English)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMessages([{ ...INITIAL_GREETING, id: `msg-${Date.now()}` }]);
                  setErrorNotice(null);
                }}
                className="p-1.5 rounded-lg"
                style={{ color: 'var(--theme-text-muted)' }}
                aria-label="Reset chat history"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg"
                style={{ color: 'var(--theme-text-muted)' }}
                aria-label="Close AI chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className="max-w-[88%] p-3 rounded-2xl leading-relaxed border"
                  style={
                    msg.sender === 'user'
                      ? {
                          backgroundColor: 'var(--theme-accent)',
                          borderColor: 'var(--theme-accent)',
                          color: 'var(--theme-btn-text)',
                          fontWeight: 600,
                        }
                      : {
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }
                  }
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>

                {msg.chips && msg.chips.length > 0 && (
                  <div className="flex flex-col gap-1.5 mt-2 w-full">
                    {msg.chips.map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendMessage(chip)}
                        className="text-left px-3 py-1.5 rounded-xl border text-[11px] font-medium transition-all flex items-center justify-between"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-accent-20)',
                          color: 'var(--theme-accent)',
                        }}
                      >
                        <span className="line-clamp-1">{chip}</span>
                        <Sparkles className="w-3 h-3 shrink-0 ml-1.5" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div
                className="flex items-center gap-2 p-2.5 rounded-xl border text-[11px] w-32"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-accent)',
                }}
              >
                <span>উত্তর তৈরি হচ্ছে...</span>
              </div>
            )}

            {errorNotice && (
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorNotice}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSendMessage(inputText);
            }}
            className="p-3 border-t flex gap-2"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="ঘড়ি বা ডেলিভারি নিয়ে প্রশ্ন লিখুন..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              className="flex-1 px-3.5 py-2.5 border rounded-xl text-xs focus:outline-none disabled:opacity-50"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="aura-btn-primary p-2.5 rounded-xl font-bold disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Bottom-left Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="aura-card flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
        style={{ borderColor: 'var(--theme-accent-35)' }}
        aria-label="Toggle AURA AI Horology Help"
      >
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--theme-accent)',
            color: 'var(--theme-btn-text)',
          }}
        >
          <Bot className="w-4 h-4" />
        </div>
        <div className="flex flex-col text-left">
          <span
            className="text-xs font-extrabold tracking-wide uppercase font-['Outfit',sans-serif] flex items-center gap-1.5"
            style={{ color: 'var(--theme-text)' }}
          >
            <span>AURA AI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          </span>
          <span
            className="hidden sm:inline text-[10px] font-semibold"
            style={{ color: 'var(--theme-accent)' }}
          >
            AI Horology Help
          </span>
        </div>
      </button>
    </aside>
  );
};
