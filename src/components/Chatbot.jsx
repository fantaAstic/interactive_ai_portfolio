import React, { useState, useEffect, useRef } from 'react';

// Render supported Markdown as React nodes, never as raw HTML.
const formatInline = (text) => {
  const pattern = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+|\/(?!\/)[^\s)]+)\)|\*\*(.*?)\*\*|\*(.*?)\*/g;
  const nodes = [];
  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    nodes.push(text.slice(lastIndex, match.index));
    const key = match.index;

    if (match[1] !== undefined) {
      const url = match[2];
      // Reject backslashes as well as non-HTTP schemes and network-path URLs.
      if (url.includes('\\')) {
        nodes.push(match[0]);
      } else {
        nodes.push(
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="text-[#2563eb] dark:text-[#60a5fa] underline hover:text-[#ea580c] font-semibold">
            {match[1]} ↗
          </a>
        );
      }
    } else if (match[3] !== undefined) {
      nodes.push(<strong key={key} className="font-semibold text-slate-900 dark:text-white">{formatInline(match[3])}</strong>);
    } else {
      nodes.push(<em key={key} className="italic">{match[4]}</em>);
    }

    lastIndex = match.index + match[0].length;
  }
  nodes.push(text.slice(lastIndex));
  return nodes;
};

const formatMessageText = (text) => {
  if (!text) return null;

  const blocks = [];
  let bullets = [];
  let listStart = 0;

  const flushList = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={`list-${listStart}`} className="list-disc list-inside space-y-1.5 my-2">
        {bullets.map(({ content, index }) => <li key={index}>{formatInline(content)}</li>)}
      </ul>
    );
    bullets = [];
  };

  text.split('\n').forEach((rawLine, index) => {
    const line = rawLine.trim();
    const isBullet = (line.startsWith('* ') || line.startsWith('- ')) && line.length > 2;

    if (isBullet) {
      if (!bullets.length) listStart = index;
      bullets.push({ content: line.substring(2).trim(), index });
    } else {
      flushList();
      if (line) blocks.push(<p key={`line-${index}`} className="mb-1.5">{formatInline(line)}</p>);
    }
  });

  flushList();
  return blocks;
};

export default function Chatbot({ inputValue, setInputValue, onClose, activeCategory, selectedProject }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi, I'm an AI assistant grounded in Fanta's portfolio data. What would you like to know about her work?" }
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  let headerTitle = "Portfolio AI Assistant";
  let headerSubtitle = "Ask about Fanta's projects, experience and technical skills.";
  let currentChips = [
    "Strongest projects",
    "ML experience",
    "SWE experience",
    "Technical skills"
  ];

  if (selectedProject) {
    headerTitle = `ABOUT ${selectedProject.title.toUpperCase()}`;
    headerSubtitle = "Ask about this project:";
    currentChips = [
      "How does it work?",
      "What ML did she use?",
      "What was her role?",
      "What challenges did she face?"
    ];
  } else if (activeCategory) {
    headerSubtitle = `Ask about Fanta's ${activeCategory.title.toLowerCase()}:`;
  }

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const query = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: query }]);
    
    setMessages(prev => [...prev, { role: 'assistant', text: "Thinking..." }]);

    try {
      const response = await fetch('/api/portfolio-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, projectTitle: selectedProject?.title ?? null })
      });

      if (response.status === 429) {
        throw new Error('Too many requests. Please try again shortly.');
      }

      const data = await response.json();
      if (!response.ok || typeof data.answer !== 'string') {
        throw new Error(data.error || 'The portfolio assistant is temporarily unavailable.');
      }

      const answer = data.answer;

      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1] = { role: 'assistant', text: answer };
        return newMsgs;
      });

    } catch (err) {
      console.error("Gemini API Error details:", err);
      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1] = { role: 'assistant', text: `Error: ${err.message}` };
        return newMsgs;
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0c1e38] relative transition-colors duration-300">
      {/* Header */}
      <div className="p-6 border-b border-slate-200/80 dark:border-blue-900/40 flex justify-between items-center bg-slate-50 dark:bg-[#132647]">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white tracking-tight text-sm uppercase font-mono">{headerTitle}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">{headerSubtitle}</p>
        </div>
        <button onClick={onClose} className="lg:hidden p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-[#ea580c] text-white rounded-br-none shadow-sm font-medium' 
                : 'bg-slate-100 dark:bg-[#1b345c] text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200/60 dark:border-blue-900/30'
            }`}>
              <div>{formatMessageText(msg.text)}</div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 pb-16 border-t border-slate-200/80 dark:border-blue-900/40 bg-white dark:bg-[#0c1e38]">
        {/* Contextual Recruiter Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {currentChips.map(chip => (
            <button
              key={chip}
              onClick={() => setInputValue(chip)}
              className="text-xs font-medium bg-slate-50 dark:bg-[#1b345c] border border-slate-200 dark:border-blue-900/40 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-full hover:border-[#ea580c] dark:hover:border-[#f97316] hover:text-[#ea580c] transition-all shadow-sm"
            >
              {chip}
            </button>
          ))}
        </div>

        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about Fanta's background..."
            className="w-full bg-slate-50 dark:bg-[#132647] border border-slate-200 dark:border-blue-900/40 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ea580c] dark:focus:ring-[#f97316] focus:border-transparent transition-all shadow-inner"
          />
          <button 
            type="submit"
            disabled={!inputValue.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#ea580c] text-white rounded-lg hover:bg-[#c2410c] disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
}
