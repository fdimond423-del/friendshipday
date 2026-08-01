import React, { useRef } from 'react';
import { Award, Download, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CertificateGeneratorProps {
  yourName: string;
  friendName: string;
}

export const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({
  yourName,
  friendName,
}) => {
  const certRef = useRef<HTMLDivElement | null>(null);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleDownload = () => {
    triggerConfetti();
    window.print();
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `🎉 Happy Friendship Day! Check out the emotional story & official Best Friends Certificate for ${yourName} & ${friendName} created by Fenil Limbachiya! ❤️`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-widest mb-4">
          <Award className="w-4 h-4" />
          OFFICIAL CERTIFICATE
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold font-cartoon text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-100 text-center mb-3">
          Best Friends for Life Certificate
        </h2>
        <p className="text-sm text-slate-300 text-center max-w-lg mb-10">
          Celebrate your unshakeable bond! Preview and save your customized official Friendship Certificate below.
        </p>

        {/* Certificate Card Design */}
        <div
          ref={certRef}
          className="relative w-full max-w-3xl bg-gradient-to-br from-amber-50 via-white to-amber-100 p-8 sm:p-12 rounded-3xl border-8 border-amber-400 shadow-2xl text-slate-900 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300"
        >
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-amber-600" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-amber-600" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-amber-600" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-amber-600" />

          {/* Certificate Inner Content */}
          <div className="flex flex-col items-center text-center border-2 border-dashed border-amber-400/60 p-6 sm:p-10 rounded-2xl bg-white/90">
            
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-white mb-4 shadow-lg">
              <Award className="w-8 h-8" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-1">
              FRIENDSHIP DAY 2026 OFFICIAL CERTIFICATE
            </span>

            <h3 className="text-2xl sm:text-4xl font-bold font-cartoon text-amber-900 mb-4">
              Certificate of Best Friends
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mb-4">
              This certificate is proudly awarded to confirm that
            </p>

            {/* Names Banner */}
            <div className="my-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-100 via-rose-100 to-amber-100 border border-amber-300 shadow-inner">
              <span className="text-2xl sm:text-4xl font-bold font-cartoon text-slate-900">
                {yourName} & {friendName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 my-4 max-w-md leading-relaxed">
              are officially recognized as <strong className="text-amber-950">Best Friends Forever</strong>. Through laughter, tears, paper boats, late-night talks, and unspoken promises, their bond shall remain unbroken.
            </p>

            <div className="w-full flex items-center justify-between mt-6 pt-6 border-t border-amber-200">
              <div className="flex flex-col items-start">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Issued On</span>
                <span className="text-xs font-bold text-slate-800">Friendship Day 2026</span>
              </div>

              {/* Gold Seal Badge */}
              <div className="w-16 h-16 rounded-full bg-amber-400 border-4 border-amber-600 flex items-center justify-center text-amber-950 font-bold font-cartoon text-[10px] shadow-md transform rotate-12">
                GOLDEN BOND
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Created By</span>
                <span className="text-xs font-bold text-amber-900 font-cartoon">Fenil Limbachiya</span>
              </div>
            </div>

          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-cartoon font-bold text-sm shadow-xl hover:from-amber-400 hover:to-rose-400 transition-all cursor-pointer transform hover:scale-105"
          >
            <Download className="w-4 h-4" />
            Print / Save Certificate
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-cartoon font-bold text-sm shadow-xl hover:bg-emerald-500 transition-all cursor-pointer transform hover:scale-105"
          >
            <Share2 className="w-4 h-4" />
            Share on WhatsApp
          </button>
        </div>

      </div>
    </section>
  );
};
