
import React, { useState } from 'react';
import { Copy, ArrowRight, Check, Sparkles, Wand2, Loader2, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { enhancePrompt } from '../services/geminiService';

const PromptHelper: React.FC = () => {
  const [description, setDescription] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = () => {
    if (!description.trim()) return;
    navigator.clipboard.writeText(description);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEnhance = async () => {
    if (!description.trim() || isEnhancing) return;
    
    setIsEnhancing(true);
    try {
      const professionalPrompt = await enhancePrompt(description);
      setDescription(professionalPrompt);
    } catch (error) {
      console.error("Failed to enhance prompt", error);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-fadeIn">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-bold border border-indigo-200 dark:border-indigo-800">
          <Sparkles size={16} />
          الخطوة الأولى: صياغة الخيال
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
          اكتب وصف <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">صورتك المثالية</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          اكتب كلمة بسيطة وسيقوم الذكاء الاصطناعي بتحويلها إلى وصف احترافي مذهل.
        </p>
      </div>

      <div className="relative group bg-white dark:bg-slate-800 p-2 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-700 transition-all hover:shadow-indigo-500/10">
        <div className="absolute -top-10 right-4 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-medium">
          <Info size={16} />
          <span>اكتب فكرتك هنا ثم اضغط على العصا السحرية</span>
        </div>
        
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="مثال: قطة في الفضاء..."
          className={`w-full h-72 p-8 bg-transparent border-none focus:ring-0 transition-all resize-none text-xl text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 ${isEnhancing ? 'opacity-50' : 'opacity-100'}`}
          disabled={isEnhancing}
        />
        
        {isEnhancing && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-slate-800/50 rounded-[2rem] backdrop-blur-sm z-10">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="animate-spin text-indigo-600" size={40} />
              <span className="font-bold text-indigo-600 dark:text-indigo-400">جاري تحسين الوصف...</span>
            </div>
          </div>
        )}

        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-3">
          <button
            onClick={handleCopy}
            disabled={!description.trim() || isEnhancing}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-lg active:scale-95 ${
              copied 
              ? 'bg-green-500 text-white' 
              : 'bg-slate-900 dark:bg-slate-700 text-white hover:opacity-90'
            } disabled:opacity-30 disabled:cursor-not-allowed`}
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
            {copied ? 'تم النسخ' : 'نسخ'}
          </button>

          <button
            onClick={handleEnhance}
            disabled={!description.trim() || isEnhancing}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed group"
          >
            {isEnhancing ? <Loader2 size={20} className="animate-spin" /> : <Wand2 size={20} className="group-hover:rotate-12 transition-transform" />}
            تحويل لوصف احترافي
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <button
          onClick={() => navigate('/generate', { state: { initialPrompt: description } })}
          disabled={!description.trim() || isEnhancing}
          className="group flex items-center justify-center gap-3 px-12 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl font-bold text-xl shadow-xl shadow-indigo-500/20 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          انتقل لتوليد الصورة
          <ArrowRight size={24} className="group-hover:translate-x-[-4px] transition-transform rotate-180" />
        </button>
        
        <p className="text-sm text-slate-500 flex items-center gap-2">
          أو ببساطة اضغط على الزر أعلاه وسيتم نقل النص تلقائياً
        </p>
      </div>
    </div>
  );
};

export default PromptHelper;
