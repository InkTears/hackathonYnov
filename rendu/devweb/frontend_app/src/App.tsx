import { useState, useRef, useEffect } from 'react';
import type { SyntheticEvent } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const res = await fetch('http://localhost:11434/api/tags');
        setIsConnected(res.ok);
      } catch {
        setIsConnected(false);
      }
    };
    checkConnection();
    const interval = setInterval(checkConnection, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'techcorp-phi3',
          prompt: userMessage,
          stream: false
        })
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '⚠️ ERREUR SYSTÈME : Impossible de joindre le réseau neural. Vérifiez le serveur d\'inférence.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <>
        <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        /* Cache la scrollbar moche sur Chrome/Safari tout en gardant le scroll */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

        <div className="flex flex-col h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200 font-sans overflow-hidden selection:bg-cyan-500/30">

          <header className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5 bg-black/20 backdrop-blur-xl shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-400/30">
                <span className="font-bold text-white text-xl tracking-wider">VL</span>
              </div>
              <div>
                <h1 className="text-2xl font-light tracking-[0.2em] text-white">VERSUS<span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">.LAB</span></h1>
                <p className="text-xs text-cyan-500/70 uppercase tracking-widest mt-0.5">TechCorp AI Terminal</p>
              </div>
            </div>

            <div className={`flex items-center gap-3 px-5 py-2.5 rounded-full border backdrop-blur-md transition-all duration-500 ${
                isConnected
                    ? 'border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                    : 'border-rose-500/30 bg-rose-500/10 shadow-[0_0_20px_rgba(244,63,94,0.15)]'
            }`}>
              <div className="relative flex h-3.5 w-3.5">
                {isConnected && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 shadow-inner ${isConnected ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
              </div>
              <span className={`text-sm font-semibold tracking-widest uppercase ${isConnected ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isConnected ? 'Neural Link Active' : 'Offline Mode'}
            </span>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth hide-scrollbar relative">
            {messages.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500/50 animate-pulse">
                  <div className="w-24 h-24 mb-6 rounded-full border border-slate-700/50 flex items-center justify-center">
                    <span className="text-4xl text-cyan-900/50 font-light">⚛</span>
                  </div>
                  <p className="tracking-widest text-sm uppercase">Système initialisé. En attente de requête...</p>
                </div>
            )}

            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                  <div className={`max-w-3xl p-6 rounded-2xl border backdrop-blur-sm ${
                      msg.role === 'user'
                          ? 'bg-gradient-to-br from-cyan-900/40 to-blue-900/20 border-cyan-700/30 text-cyan-50 rounded-tr-sm shadow-[0_5px_15px_rgba(6,182,212,0.1)]'
                          : 'bg-slate-800/40 border-slate-700/50 text-slate-200 rounded-tl-sm shadow-lg'
                  }`}>
                    <div className="flex items-center gap-2 mb-3 opacity-60">
                      <div className={`w-2 h-2 rounded-full ${msg.role === 'user' ? 'bg-cyan-400' : 'bg-indigo-400'}`}></div>
                      <span className="text-xs uppercase tracking-widest font-semibold text-slate-300">
                    {msg.role === 'user' ? 'Opérateur' : 'Phi-3.5 Analyst'}
                  </span>
                    </div>
                    <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">{msg.content}</div>
                  </div>
                </div>
            ))}

            {isLoading && (
                <div className="flex justify-start animate-fade-in-up">
                  <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl rounded-tl-sm flex items-center gap-4 shadow-lg">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                      <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                    </div>
                    <span className="text-sm text-cyan-400/80 font-medium tracking-widest uppercase">Traitement des données...</span>
                  </div>
                </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </main>

          <footer className="relative z-10 p-6 bg-gradient-to-t from-black via-slate-950 to-transparent">
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>

              <div className="relative flex gap-4 bg-slate-900 border border-slate-700/50 rounded-2xl p-2 shadow-2xl backdrop-blur-xl">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Entrez votre directive d'analyse..."
                    className="flex-1 bg-transparent px-6 py-4 text-slate-100 placeholder-slate-500 focus:outline-none text-base w-full"
                    disabled={!isConnected}
                />
                <button
                    type="submit"
                    disabled={isLoading || !isConnected || !input.trim()}
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold tracking-widest uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]"
                >
                  <span>Exécuter</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </form>
            {!isConnected && (
                <p className="text-center text-rose-500/80 text-xs mt-4 font-medium tracking-widest uppercase">
                  Action requise : Lancez le serveur Ollama pour activer l'interface
                </p>
            )}
          </footer>

        </div>
      </>
  );
}