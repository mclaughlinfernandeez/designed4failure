import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, FileText, AlertCircle } from 'lucide-react';
import { getGovLLMResponse } from '@/src/services/govLlm';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface GovLLMInterfaceProps {
  context: string;
}

export const GovLLMInterface: React.FC<GovLLMInterfaceProps> = ({ context }) => {
  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; content: string }[]>([
    { 
      role: 'bot', 
      content: 'RIGOR-PRS-Secure++ Gov-LLM Interface active. I am your cognitive prosthetic for neurogenetic adjudication. How can I assist you with your functional profile or procedural obligations?' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await getGovLLMResponse(userMsg, context);
      setMessages(prev => [...prev, { role: 'bot', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: "System error: Failed to retrieve adjudication logic." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-xl flex flex-col h-[500px] overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-gov-blue text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-gov-gold" />
          <h3 className="font-bold text-sm tracking-tight">GOV-LLM COGNITIVE PROSTHETIC</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-80">Latency: 1.2s</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.role === 'bot' ? "bg-gov-blue text-white" : "bg-gov-gold text-white"
              )}>
                {msg.role === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                msg.role === 'bot' ? "bg-white text-slate-800 rounded-tl-none border border-slate-100" : "bg-gov-blue text-white rounded-tr-none"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex gap-3 mr-auto">
            <div className="w-8 h-8 rounded-full bg-gov-blue text-white flex items-center justify-center shrink-0">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3 rounded-2xl bg-white text-slate-400 text-xs italic border border-slate-100">
              Synthesizing neurogenetic evidence trace...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 bg-white">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Query adjudication logic or SSA listing mapping..."
            className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gov-blue text-white rounded-lg hover:bg-gov-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-400">
          <AlertCircle className="w-3 h-3" />
          <span>All responses are cryptographically shredded after session termination.</span>
        </div>
      </div>
    </div>
  );
};
