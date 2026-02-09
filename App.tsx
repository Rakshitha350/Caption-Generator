
import React, { useState, useCallback } from 'react';
import { Platform, Tone, Caption } from './types';
import { PLATFORMS, TONES } from './constants';
import { generateCaptions } from './services/geminiService';
import Button from './components/Button';
import CaptionCard from './components/CaptionCard';

const App: React.FC = () => {
  const [context, setContext] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
  const [selectedTone, setSelectedTone] = useState<Tone | null>(null);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!context.trim() || !selectedPlatform || !selectedTone) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const results = await generateCaptions({
        context,
        platform: selectedPlatform,
        tone: selectedTone
      });
      setCaptions(results);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }, [context, selectedPlatform, selectedTone]);

  const handleClear = () => {
    setContext('');
    setSelectedPlatform(null);
    setSelectedTone(null);
    setCaptions([]);
    setError(null);
  };

  const isFormValid = context.trim() !== '' && selectedPlatform !== null && selectedTone !== null;

  return (
    <div className="min-h-screen max-w-2xl mx-auto px-4 py-8 md:py-16">
      {/* Header */}
      <header className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-600 text-white text-2xl mb-4 shadow-lg shadow-indigo-200">
          ✍️
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Captio</h1>
        <p className="mt-2 text-gray-500 font-medium">Smart captions for your next post</p>
      </header>

      {/* Main Input Form */}
      <main className="space-y-8">
        <section className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100">
          <div className="space-y-6">
            {/* Context Input */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                What's your post about?
              </label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="e.g., Just climbed Mount Fuji, I'm exhausted but the view was worth it! 🏔️"
                className="w-full h-32 px-4 py-3 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none text-gray-800"
              />
            </div>

            {/* Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Platform Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                  Select Platform
                </label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => setSelectedPlatform(p.label)}
                      className={`flex-1 min-w-[100px] flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        selectedPlatform === p.label 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                          : 'border-gray-100 hover:border-gray-200 text-gray-600 bg-white'
                      }`}
                    >
                      <span className="text-xl mb-1">{p.icon}</span>
                      <span className="text-xs font-bold">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                  Select Tone
                </label>
                <div className="flex flex-wrap gap-2">
                  {TONES.map((t) => (
                    <button
                      key={t.label}
                      onClick={() => setSelectedTone(t.label)}
                      className={`flex-1 min-w-[100px] flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        selectedTone === t.label 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                          : 'border-gray-100 hover:border-gray-200 text-gray-600 bg-white'
                      }`}
                    >
                      <span className="text-xl mb-1">{t.icon}</span>
                      <span className="text-xs font-bold">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button 
                onClick={handleGenerate} 
                isLoading={isLoading} 
                className="flex-1 text-lg py-4"
                disabled={!isFormValid}
              >
                Generate Captions
              </Button>
              {(captions.length > 0 || context || selectedPlatform || selectedTone) && (
                <Button 
                  variant="secondary" 
                  onClick={handleClear}
                  className="px-4"
                  title="Clear all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Results Section */}
        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-2xl flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {(captions.length > 0 || isLoading) && (
          <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              ✨ Suggested Captions
              <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                {captions.length} results
              </span>
            </h2>
            
            <div className="space-y-4">
              {isLoading ? (
                // Skeleton loading state
                [1, 2, 3].map((i) => (
                  <div key={i} className="bg-white border border-gray-100 p-5 rounded-2xl animate-pulse">
                    <div className="h-4 bg-gray-100 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-gray-50 rounded w-1/2"></div>
                  </div>
                ))
              ) : (
                captions.map((caption) => (
                  <CaptionCard key={caption.id} caption={caption} />
                ))
              )}
            </div>

            {captions.length > 0 && !isLoading && (
              <div className="text-center pt-4">
                <button 
                  onClick={handleGenerate}
                  className="text-indigo-600 hover:text-indigo-700 text-sm font-bold flex items-center gap-2 mx-auto"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Regenerate captions
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer info */}
      <footer className="mt-20 pt-10 border-t border-gray-100 text-center text-gray-400 text-xs">
        <p>&copy; {new Date().getFullYear()} Captio. Powered by Gemini Flash.</p>
      </footer>
    </div>
  );
};

export default App;
