import React, { useState } from 'react';

const App = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  // Theme Colors
  const colors = {
    bg: '#F9F8F3', // Soft Beige
    sage: '#84A59D', // Sage Green
    mutedBlue: '#778DA9', // Muted Blue
    charcoal: '#2F3E46', // Dark Gray Text
    accent: '#F28482', // Soft Coral Accent
    cardBg: '#FFFFFF',
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 sm:p-8"
      style={{ backgroundColor: colors.bg, fontFamily: "'Inter', sans-serif" }}
    >
      {/* Main Flashcard Container (Portrait) */}
      <div 
        className="w-full max-w-[450px] min-h-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative"
        style={{ border: `1px solid rgba(0,0,0,0.05)` }}
      >
        
        {/* Header Section */}
        <header className="pt-12 pb-8 px-8 text-center" style={{ backgroundColor: colors.sage }}>
          <h1 className="text-2xl font-bold tracking-widest text-white uppercase mb-1">
            Tablet Dosage Calculation
          </h1>
          <p className="text-white/80 text-xs font-medium tracking-widest uppercase">
            NCLEX-Style Medication Math
          </p>
        </header>

        {/* Question Card (Always Visible) */}
        <div className="px-8 pt-10 pb-6 flex-grow flex flex-col">
          <div className="mb-8">
            <span 
              className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block"
              style={{ color: colors.mutedBlue }}
            >
              Case Scenario
            </span>
            <div 
              className="p-6 rounded-3xl leading-relaxed text-lg font-medium"
              style={{ backgroundColor: '#F3F5F7', color: colors.charcoal }}
            >
              The provider prescribes <span className="font-bold underline decoration-2">Amoxicillin 500 mg</span> by mouth.
              <br /><br />
              The medication is available as <span className="font-bold underline decoration-2">250 mg tablets</span>.
              <br /><br />
              How many tablets should the nurse administer for one dose?
            </div>
          </div>

          {/* Reveal Button / Interaction */}
          {!isRevealed ? (
            <button
              onClick={() => setIsRevealed(true)}
              className="mt-4 w-full py-6 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all hover:bg-slate-50 group"
              style={{ borderColor: colors.mutedBlue, color: colors.mutedBlue }}
            >
              <svg className="w-6 h-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />
              </svg>
              <span className="font-bold text-sm tracking-widest uppercase">Tap to reveal solution</span>
            </button>
          ) : (
            /* Solution Flowchart Section */
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-center" style={{ color: colors.mutedBlue }}>
                Step-by-Step Breakdown
              </h3>
              
              <div className="space-y-0 flex flex-col items-center">
                {/* Step 1 */}
                <div className="w-full p-4 rounded-xl border flex justify-between items-center" style={{ borderColor: '#E5E7EB' }}>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Step 1: Ordered</span>
                  <span className="font-bold text-slate-700">500 mg</span>
                </div>
                <div className="h-4 w-px bg-slate-200"></div>

                {/* Step 2 */}
                <div className="w-full p-4 rounded-xl border flex justify-between items-center" style={{ borderColor: '#E5E7EB' }}>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Step 2: Available</span>
                  <span className="font-bold text-slate-700">250 mg / tab</span>
                </div>
                <div className="h-4 w-px bg-slate-200"></div>

                {/* Step 3 */}
                <div className="w-full p-4 rounded-xl border flex justify-between items-center" style={{ borderColor: '#E5E7EB' }}>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Step 3: Formula</span>
                  <span className="font-bold italic text-slate-600">Ordered ÷ Available</span>
                </div>
                <div className="h-4 w-px bg-slate-200"></div>

                {/* Step 4 */}
                <div className="w-full p-4 rounded-xl border flex flex-col items-center justify-center gap-1" style={{ borderColor: '#E5E7EB' }}>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Step 4: Calculation</span>
                  <span className="text-xl font-black text-slate-800 tracking-tight">500 mg ÷ 250 mg</span>
                </div>
              </div>

              {/* Final Answer Highlight */}
              <div className="pt-6">
                <div 
                  className="rounded-2xl p-6 text-center shadow-lg transform transition-all scale-105"
                  style={{ backgroundColor: colors.mutedBlue }}
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/70 mb-1">Final Answer</p>
                  <p className="text-3xl font-black text-white">2 Tablets</p>
                </div>
              </div>

              <button 
                onClick={() => setIsRevealed(false)}
                className="w-full text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-4 hover:text-slate-600 transition-colors"
              >
                Reset Flashcard
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="py-8 px-8 border-t border-slate-50 text-center bg-slate-50/50">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: colors.charcoal }}>
            © nurse.abaid
          </p>
          <p className="text-[10px] text-slate-500 font-medium">Original Nursing Education Content</p>
          <p className="text-[9px] text-slate-400 italic mt-2">For personal study use only</p>
        </footer>

      </div>
    </div>
  );
};

export default App;
