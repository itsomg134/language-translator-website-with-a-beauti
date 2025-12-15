import React, { useState, useEffect, useRef } from 'react';
import { Globe, ArrowRightLeft, Volume2, Copy, Trash2, History } from 'lucide-react';

export default function TranslatorApp() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const canvasRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' }
  ];

  // 3D Background Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 1500;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.vz = Math.random() * 2 + 1;
      }

      update() {
        this.z -= this.vz;
        if (this.z <= 0) {
          this.z = 1500;
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
        }
        this.x += this.vx;
        this.y += this.vy;
      }

      draw() {
        const scale = 1000 / this.z;
        const x2d = (this.x - canvas.width / 2) * scale + canvas.width / 2;
        const y2d = (this.y - canvas.height / 2) * scale + canvas.height / 2;
        const size = (1 - this.z / 1500) * 3;
        const opacity = 1 - this.z / 1500;

        ctx.fillStyle = `rgba(99, 102, 241, ${opacity * 0.6})`;
        ctx.beginPath();
        ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;

    setIsTranslating(true);
    
    // Simulate translation with a delay
    setTimeout(() => {
      const mockTranslation = `[${targetLang.toUpperCase()}] ${sourceText}`;
      setTranslatedText(mockTranslation);
      
      const newHistoryItem = {
        id: Date.now(),
        source: sourceText,
        translated: mockTranslation,
        sourceLang,
        targetLang,
        timestamp: new Date().toLocaleString()
      };
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 20));
      setIsTranslating(false);
    }, 800);
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const loadFromHistory = (item) => {
    setSourceText(item.source);
    setTranslatedText(item.translated);
    setSourceLang(item.sourceLang);
    setTargetLang(item.targetLang);
    setShowHistory(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-900 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      
      <div className="relative z-10 min-h-screen backdrop-blur-sm">
        {/* Header */}
        <header className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Globe className="w-10 h-10 text-indigo-400 animate-pulse" />
                  <div className="absolute inset-0 bg-indigo-400 blur-xl opacity-50 animate-pulse" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    3D Translator
                  </h1>
                  <p className="text-sm text-gray-400">Translate across languages instantly</p>
                </div>
              </div>
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600/30 hover:bg-indigo-600/50 backdrop-blur-md rounded-lg border border-indigo-400/30 transition-all duration-300 hover:scale-105"
              >
                <History className="w-5 h-5 text-indigo-300" />
                <span className="text-indigo-200 font-medium">History ({history.length})</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Translation Interface */}
            <div className="space-y-6">
              {/* Language Selectors */}
              <div className="flex items-center justify-between gap-4">
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code} className="bg-slate-800">
                      {lang.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={swapLanguages}
                  className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:scale-110 transition-transform duration-300 shadow-lg shadow-indigo-500/50"
                >
                  <ArrowRightLeft className="w-5 h-5 text-white" />
                </button>

                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code} className="bg-slate-800">
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Source Text */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
                <textarea
                  value={sourceText}
                  onChange={(e) => setSourceText(e.target.value)}
                  placeholder="Enter text to translate..."
                  className="w-full h-40 bg-transparent text-white placeholder-gray-400 resize-none focus:outline-none text-lg"
                />
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                  <span className="text-sm text-gray-400">{sourceText.length} characters</span>
                  <button
                    onClick={handleTranslate}
                    disabled={!sourceText.trim() || isTranslating}
                    className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg text-white font-medium hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/50"
                  >
                    {isTranslating ? 'Translating...' : 'Translate'}
                  </button>
                </div>
              </div>

              {/* Translated Text */}
              {translatedText && (
                <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-md border border-indigo-400/30 rounded-2xl p-6 shadow-2xl animate-in">
                  <div className="text-white text-lg mb-4">{translatedText}</div>
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => copyToClipboard(translatedText)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 hover:scale-110"
                    >
                      <Copy className="w-5 h-5 text-indigo-300" />
                    </button>
                    <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 hover:scale-110">
                      <Volume2 className="w-5 h-5 text-indigo-300" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* History Panel */}
            <div className={`transition-all duration-500 ${showHistory ? 'opacity-100' : 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl h-full">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Translation History</h2>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="p-2 bg-red-600/20 hover:bg-red-600/40 rounded-lg transition-all duration-300 hover:scale-110"
                    >
                      <Trash2 className="w-5 h-5 text-red-400" />
                    </button>
                  )}
                </div>

                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {history.length === 0 ? (
                    <div className="text-center py-12">
                      <History className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">No translation history yet</p>
                    </div>
                  ) : (
                    history.map(item => (
                      <div
                        key={item.id}
                        onClick={() => loadFromHistory(item)}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-4 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs text-indigo-400 font-medium">
                            {languages.find(l => l.code === item.sourceLang)?.name} → {languages.find(l => l.code === item.targetLang)?.name}
                          </span>
                          <span className="text-xs text-gray-500">{item.timestamp}</span>
                        </div>
                        <p className="text-white text-sm mb-2">{item.source}</p>
                        <p className="text-indigo-300 text-sm">{item.translated}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(99, 102, 241, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(99, 102, 241, 0.7);
        }
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: animate-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}