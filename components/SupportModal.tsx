
import React, { useState, useEffect } from 'react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialError?: string | null;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose, initialError }) => {
  const [category, setCategory] = useState<'bug' | 'billing' | 'feature'>('bug');
  const [message, setMessage] = useState(initialError ? `System Error Reported: ${initialError}` : '');
  const [sent, setSent] = useState(false);

  // Sync message with initialError each time modal opens
  useEffect(() => {
    if (isOpen) {
      setMessage(initialError ? `System Error Reported: ${initialError}` : '');
      setSent(false);
    }
  }, [isOpen, initialError]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would integrate with an API or Email service
    console.log("Support Ticket Sent:", { category, message });
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-xl glass border border-white/10 rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        {!sent ? (
          <>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-orange-600/20 text-orange-500 rounded-2xl flex items-center justify-center border border-orange-600/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Support Relay</h3>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Secure Admin Channel: Active</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-3 gap-3">
                {(['bug', 'billing', 'feature'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                      category === cat ? 'bg-orange-600 border-orange-600 text-white' : 'bg-white/5 border-white/10 text-slate-500 hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Message Payload</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the issue or feedback..."
                  className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-6 text-sm text-white focus:border-orange-500 transition-all outline-none resize-none"
                />
              </div>

              <button type="submit" className="w-full py-6 bg-white text-slate-950 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-200 transition-all active:scale-95 shadow-2xl">
                Transmit Signal
              </button>
            </form>
          </>
        ) : (
          <div className="py-20 text-center flex flex-col items-center justify-center animate-in fade-in zoom-in-95">
            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 border border-green-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Signal Received</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Admin will review your manifest within 2 hours.</p>
          </div>
        )}
      </div>
    </div>
  );
};
