
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Wand2, Download, Loader2, ClipboardPaste, AlertCircle, Image as ImageIcon, Sparkles } from 'lucide-react';
import { generateImage } from '../services/geminiService';

const ImageGenerator: React.FC = () => {
  const location = useLocation();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (location.state?.initialPrompt) {
      setPrompt(location.state.initialPrompt);
    }
  }, [location.state]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setPrompt(text);
    } catch (err) {
      console.error('فشل الوصول للحافظة:', err);
      setError('يرجى السماح بالوصول للحافظة أو لصق النص يدوياً.');
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedImageUrl(null);
    
    try {
      const imageUrl = await generateImage(prompt);
      setGeneratedImageUrl(imageUrl);
    } catch (err: any) {
      setError(err.message || 'فشل توليد الصورة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImageUrl) return;
    const link = document.createElement('a');
    link.href = generatedImageUrl;
    link.download = `ai-art-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm font-bold border border-purple-200 dark:border-purple-800">
          <Sparkles size={16} />
          الخطوة الثانية: تجسيد الفن
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">الصق الوصف وأنشئ سحرك</h2>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl -z-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 blur-3xl -z-10 rounded-full"></div>
        
        <div className="space-y-6">
          <div className="relative">
            <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 mr-2">
              الوصف (البرومبت)
            </label>
            <div className="relative group">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="الصق الوصف هنا..."
                className="w-full px-6 py-5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-slate-800 dark:text-slate-200 text-lg pr-14"
              />
              <button
                onClick={handlePaste}
                title="لصق من الحافظة"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
              >
                <ClipboardPaste size={22} />
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full group flex items-center justify-center gap-4 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xl shadow-xl transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin" size={26} />
                <span>جاري استحضار الفن...</span>
              </>
            ) : (
              <>
                <Wand2 size={26} className="text-indigo-500" />
                <span>توليد وتحويل الوصف لصورة</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-5 bg-red-50 dark:bg-red-900/20 border-2 border-red-100 dark:border-red-800/50 rounded-2xl flex items-center gap-4 text-red-600 dark:text-red-400 animate-shake">
          <AlertCircle size={24} />
          <p className="font-medium">{error}</p>
        </div>
      )}

      <div className="min-h-[400px] flex items-center justify-center">
        {isGenerating ? (
          <div className="flex flex-col items-center gap-6 animate-pulse">
            <div className="w-64 h-64 md:w-96 md:h-96 bg-slate-100 dark:bg-slate-800 rounded-[3rem] border-4 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center">
              <Loader2 size={48} className="text-indigo-500 animate-spin" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-bold text-lg">الذكاء الاصطناعي يرسم الآن...</p>
          </div>
        ) : generatedImageUrl ? (
          <div className="w-full space-y-8 animate-scaleUp">
            <div className="relative group max-w-2xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white dark:bg-slate-900 p-2 rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img 
                  src={generatedImageUrl} 
                  alt="AI Generated" 
                  className="w-full aspect-square object-cover rounded-[2rem] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={handleDownload}
                className="group flex items-center gap-3 px-12 py-5 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-black text-xl shadow-2xl shadow-green-500/20 transition-all hover:-translate-y-1 active:scale-95"
              >
                <Download size={24} className="group-hover:translate-y-1 transition-transform" />
                تحميل الصورة الآن
              </button>
              <p className="text-slate-500 dark:text-slate-500 text-sm">تم التوليد بجودة عالية بدقة PNG</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-300 dark:text-slate-700 text-center">
            <div className="p-8 rounded-full bg-slate-50 dark:bg-slate-900/50 mb-6 border-2 border-dashed border-slate-100 dark:border-slate-800">
              <ImageIcon size={80} strokeWidth={1} />
            </div>
            <p className="text-2xl font-bold mb-2 text-slate-400 dark:text-slate-600">جاهز للإبداع؟</p>
            <p className="max-w-xs text-slate-400 dark:text-slate-600">الصق البرومبت الخاص بك في الأعلى واضغط على زر التوليد لرؤية النتائج</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
