import React, { useState } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  TrendingUp, 
  Search, 
  Upload, 
  Loader2,
  Instagram,
  Crown
} from 'lucide-react';
import { AppMode, GeneratedResult } from './types';
import * as GeminiService from './services/geminiService';
import HashtagList from './components/HashtagList';
import PremiumModal from './components/PremiumModal';

function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.TEXT);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [showPremium, setShowPremium] = useState(false);
  
  // Text Input State
  const [topic, setTopic] = useState('');
  
  // Image Input State
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const resetState = () => {
    setResult(null);
    setTopic('');
    setImagePreview(null);
    setImageFile(null);
  };

  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    resetState();
    // Auto fetch for trending
    if (newMode === AppMode.TRENDING) {
      handleGenerate(newMode);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async (currentMode: AppMode = mode) => {
    setLoading(true);
    setResult(null);
    try {
      let data: GeneratedResult;
      
      if (currentMode === AppMode.TEXT) {
        if (!topic.trim()) return;
        data = await GeminiService.generateFromText(topic);
      } else if (currentMode === AppMode.IMAGE) {
        if (!imageFile) return;
        const base64 = await GeminiService.fileToBase64(imageFile);
        data = await GeminiService.generateFromImage(base64, imageFile.type);
      } else {
        data = await GeminiService.getTrendingTopics();
      }
      
      setResult(data);
    } catch (error) {
      alert("Something went wrong. Please check your connection and API limits.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <PremiumModal isOpen={showPremium} onClose={() => setShowPremium(false)} />
      
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-purple-500 to-pink-500 p-2 rounded-lg text-white">
              <Instagram size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">
              InstaTag Pro
            </span>
          </div>
          <div className="flex items-center gap-4">
             {/* Premium Button */}
             <button
              onClick={() => setShowPremium(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-orange-200 hover:scale-105 transition-all animate-pulse"
            >
              <Crown size={18} className="fill-white" />
              <span className="hidden md:inline">Buy Followers & Likes</span>
              <span className="md:hidden">Boost</span>
            </button>
           
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Results View */}
        {result ? (
          <HashtagList data={result} onReset={resetState} />
        ) : (
          /* Input View */
          <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
            
            <div className="text-center mb-10 space-y-4 max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                Boost your reach with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                  AI-Powered Hashtags
                </span>
              </h1>
              <p className="text-gray-500 text-lg">
                Generate professional, trending, and highly relevant hashtags for your content in seconds.
              </p>
              
              {/* Secondary Banner CTA */}
              <button 
                onClick={() => setShowPremium(true)}
                className="inline-flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-full text-sm font-semibold hover:bg-amber-100 transition-colors mt-2 border border-amber-200"
              >
                <Crown size={14} className="fill-amber-600" />
                Want guaranteed growth? Get organic followers today →
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 flex gap-1 mb-8">
              {[
                { id: AppMode.TEXT, icon: Search, label: 'Keyword' },
                { id: AppMode.IMAGE, icon: ImageIcon, label: 'Image' },
                { id: AppMode.TRENDING, icon: TrendingUp, label: 'Trending' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleModeChange(m.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                    ${mode === m.id 
                      ? 'bg-gray-900 text-white shadow-md' 
                      : 'text-gray-600 hover:bg-gray-50'
                    }
                  `}
                >
                  <m.icon size={18} />
                  {m.label}
                </button>
              ))}
            </div>

            {/* Input Areas */}
            <div className="w-full max-w-xl">
              
              {/* Text Input */}
              {mode === AppMode.TEXT && (
                <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-100 flex items-center p-2">
                  <div className="pl-4 text-gray-400">
                    <Sparkles size={20} />
                  </div>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                    placeholder="E.g., Travel vlog in Japan, Vegan recipes..."
                    className="flex-1 p-4 outline-none text-gray-800 placeholder-gray-400 bg-transparent"
                  />
                  <button
                    onClick={() => handleGenerate()}
                    disabled={!topic || loading}
                    className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : 'Generate'}
                  </button>
                </div>
              )}

              {/* Image Input */}
              {mode === AppMode.IMAGE && (
                <div className="space-y-6">
                  <div className={`relative border-2 border-dashed rounded-3xl p-8 text-center transition-all duration-300
                      ${imagePreview ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-gray-400 bg-white'}
                  `}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    
                    {imagePreview ? (
                      <div className="relative z-0">
                         <img 
                           src={imagePreview} 
                           alt="Preview" 
                           className="max-h-64 mx-auto rounded-xl shadow-md object-contain" 
                         />
                         <p className="mt-4 text-sm text-purple-600 font-medium">Click to change image</p>
                      </div>
                    ) : (
                      <div className="py-8">
                        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                          <Upload size={32} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-700">Upload your photo</h3>
                        <p className="text-gray-500 text-sm mt-2">JPG, PNG up to 5MB</p>
                      </div>
                    )}
                  </div>
                  
                  {imagePreview && (
                    <button
                      onClick={() => handleGenerate()}
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? <Loader2 className="animate-spin" /> : (
                        <>
                          <Sparkles size={20} />
                          Generate Hashtags
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {/* Trending Loader */}
              {mode === AppMode.TRENDING && (
                 <div className="text-center py-12">
                   {loading ? (
                     <div className="flex flex-col items-center gap-4 text-gray-500">
                       <Loader2 className="w-10 h-10 animate-spin text-pink-500" />
                       <p>Scanning viral trends...</p>
                     </div>
                   ) : (
                      <div className="text-gray-500">
                        <p>Ready to find what's trending?</p>
                        <button 
                          onClick={() => handleGenerate()}
                          className="mt-4 text-pink-600 font-semibold hover:underline"
                        >
                          Refresh Trends
                        </button>
                      </div>
                   )}
                 </div>
              )}

            </div>
            
            {/* Quick Tips */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center max-w-4xl opacity-80">
               <div className="p-4">
                 <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                   <TrendingUp size={18} />
                 </div>
                 <h4 className="font-semibold text-gray-800">Boost Reach</h4>
                 <p className="text-xs text-gray-500 mt-1">Use a mix of popular and niche tags.</p>
               </div>
               <div className="p-4">
                 <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                   <ImageIcon size={18} />
                 </div>
                 <h4 className="font-semibold text-gray-800">Visual Analysis</h4>
                 <p className="text-xs text-gray-500 mt-1">AI sees your image context.</p>
               </div>
               <div className="p-4">
                 <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                   <Sparkles size={18} />
                 </div>
                 <h4 className="font-semibold text-gray-800">Fresh Ideas</h4>
                 <p className="text-xs text-gray-500 mt-1">Never run out of caption ideas.</p>
               </div>
            </div>

          </div>
        )}
      </main>
      
      {/* Fixed Floating Action Button (FAB) for Premium Services */}
      <button
        onClick={() => setShowPremium(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gray-900/90 backdrop-blur-md text-white px-5 py-3 rounded-full shadow-2xl border border-amber-500/50 hover:border-amber-400 transition-all hover:scale-105 group"
      >
          <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-lg group-hover:bg-amber-500/30 transition-all"></div>
          <div className="relative bg-gradient-to-br from-amber-400 to-orange-600 p-2 rounded-full shadow-inner">
             <Crown size={20} className="text-white fill-white animate-pulse" />
          </div>
          <div className="relative flex flex-col items-start">
             <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider leading-tight">Get Famous</span>
             <span className="font-bold text-sm">Buy Followers</span>
          </div>
      </button>

    </div>
  );
}

export default App;