
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export const MarketingStudio: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const generatePromoVideo = async () => {
    setError(null);
    setLoading(true);
    setStatus('Authenticating with Google VEO...');

    try {
      // @ts-ignore - aistudio globals
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        setStatus('Please select a paid API key for video generation.');
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      setStatus('Prompting Industrial Vision Engine...');
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'Cinematic high-tech 3D animation. A glowing orange phoenix bird rises from a chaotic pile of paper invoices. As it flies, the papers transform into a perfectly organized 3D digital grid of data. Professional lighting, 4k, futuristic, industrial aesthetic, LinkedIn ad style.',
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      const loadingMessages = [
        'Igniting the Phoenix Engine...',
        'Transforming messy pixels into data...',
        'Rendering cinematic lighting...',
        'Finalizing industrial transitions...',
        'Polishing for LinkedIn quality...'
      ];

      let msgIndex = 0;
      while (!operation.done) {
        setStatus(loadingMessages[msgIndex % loadingMessages.length]);
        msgIndex++;
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        setStatus('Fetching video content...');
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
      } else {
        throw new Error("Video generation failed to return a valid URI.");
      }

    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setError("API Key Error: Please ensure you have a paid project selected in the Google AI Studio dialog.");
        // @ts-ignore
        window.aistudio.openSelectKey();
      } else {
        setError(err.message || "Something went wrong during video generation.");
      }
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 max-w-5xl mx-auto pb-20">
      <div className="glass border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-[100px] -z-10"></div>
        
        <div className="mb-12">
          <div className="inline-block bg-orange-600/20 text-orange-500 border border-orange-600/30 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
            Phoenix Creative Studio
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-4">LinkedIn Ad Generator</h1>
          <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
            Create a professional 1080p promotional video for your social media. Our AI uses the **Google Veo** model to visualize the power of Phoenix Data Integrator.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                Current Script
              </h3>
              <p className="text-sm text-slate-400 italic">
                "From Paper Chaos to Digital Precision. Phoenix AI rising from the messy world of invoices into the structured future of supply chain data."
              </p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={generatePromoVideo}
                disabled={loading}
                className={`w-full py-6 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-4 ${
                  loading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-orange-600 hover:bg-orange-500 text-white shadow-2xl shadow-orange-600/30 hover:scale-[1.02]'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    Generate LinkedIn Ad
                  </>
                )}
              </button>
              
              <p className="text-[10px] text-center text-slate-500 uppercase font-black tracking-widest">
                Requires Paid API Key Selection • Google Veo v3.1
              </p>
              
              <div className="text-center">
                 <a 
                   href="https://ai.google.dev/gemini-api/docs/billing" 
                   target="_blank" 
                   className="text-[10px] text-orange-500 hover:underline font-bold"
                 >
                   Learn about API Billing & Key Selection
                 </a>
              </div>
            </div>

            {status && (
              <div className="p-4 bg-orange-600/10 border border-orange-600/20 rounded-xl animate-pulse">
                <p className="text-xs font-black text-orange-500 text-center uppercase tracking-widest">{status}</p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <p className="text-xs font-black text-red-500 mb-1">STATION ERROR</p>
                <p className="text-[11px] text-red-400">{error}</p>
              </div>
            )}
          </div>

          <div className="aspect-video bg-slate-900 rounded-2xl border border-white/5 flex flex-col items-center justify-center overflow-hidden shadow-2xl relative">
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-8 opacity-20">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-4"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="m10 8 6 4-6 4V8z"/></svg>
                <p className="font-black text-[10px] uppercase tracking-[0.5em]">Video Render Preview</p>
              </div>
            )}
            {loading && (
              <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center backdrop-blur-sm">
                 <div className="w-16 h-16 border-t-4 border-orange-500 rounded-full animate-spin mb-4"></div>
                 <p className="text-orange-500 font-black text-[10px] uppercase tracking-widest">Processing Frames...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
