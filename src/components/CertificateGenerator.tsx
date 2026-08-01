import React, { useState } from 'react';
import { Award, Download, Share2, Palette, FileText, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { jsPDF } from 'jspdf';
import { sfx } from '../utils/sfxEngine';

interface CertificateGeneratorProps {
  yourName: string;
  friendName: string;
}

export const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({
  yourName,
  friendName,
}) => {
  const [theme, setTheme] = useState<'gold' | 'pink' | 'blue'>('gold');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const themeStyles = {
    gold: {
      border: 'border-amber-400',
      bg: 'from-amber-50 via-white to-amber-100',
      innerBorder: 'border-amber-400/60',
      badgeBg: 'from-amber-400 to-rose-500',
      namesBg: 'from-amber-100 via-rose-100 to-amber-100',
      titleColor: 'text-amber-950',
      sealBg: 'bg-amber-400 border-amber-600 text-amber-950'
    },
    pink: {
      border: 'border-rose-400',
      bg: 'from-rose-50 via-white to-pink-100',
      innerBorder: 'border-rose-400/60',
      badgeBg: 'from-rose-500 to-purple-500',
      namesBg: 'from-rose-100 via-pink-100 to-rose-100',
      titleColor: 'text-rose-950',
      sealBg: 'bg-rose-400 border-rose-600 text-rose-950'
    },
    blue: {
      border: 'border-sky-400',
      bg: 'from-sky-50 via-white to-indigo-100',
      innerBorder: 'border-sky-400/60',
      badgeBg: 'from-sky-400 to-indigo-600',
      namesBg: 'from-sky-100 via-indigo-100 to-sky-100',
      titleColor: 'text-sky-950',
      sealBg: 'bg-sky-400 border-sky-600 text-sky-950'
    }
  };

  const currentStyle = themeStyles[theme];

  const triggerConfetti = () => {
    sfx.playHeartSFX();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Canvas Offscreen Generator
  const generateCanvas = (): HTMLCanvasElement | null => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Background Gradient
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
    if (theme === 'pink') {
      gradient.addColorStop(0, '#fff1f2');
      gradient.addColorStop(1, '#fce7f3');
    } else if (theme === 'blue') {
      gradient.addColorStop(0, '#f0f9ff');
      gradient.addColorStop(1, '#e0e7ff');
    } else {
      gradient.addColorStop(0, '#fffbeb');
      gradient.addColorStop(1, '#fef3c7');
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 800);

    // Outer Border
    ctx.strokeStyle = theme === 'pink' ? '#f43f5e' : theme === 'blue' ? '#0284c7' : '#d97706';
    ctx.lineWidth = 16;
    ctx.strokeRect(20, 20, 1160, 760);

    // Inner Dashed Border
    ctx.setLineDash([10, 10]);
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, 1120, 720);
    ctx.setLineDash([]);

    // Title & Text
    ctx.textAlign = 'center';
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('FRIENDSHIP DAY 2026 OFFICIAL CERTIFICATE', 600, 120);

    ctx.fillStyle = '#451a03';
    ctx.font = 'bold 52px cursive, sans-serif';
    ctx.fillText('Certificate of Best Friends', 600, 200);

    ctx.fillStyle = '#475569';
    ctx.font = '22px sans-serif';
    ctx.fillText('This certificate is proudly awarded to confirm that', 600, 270);

    // Names Box Background
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(250, 310, 700, 90);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(250, 310, 700, 90);

    // Names
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 44px cursive, sans-serif';
    ctx.fillText(`${yourName} & ${friendName}`, 600, 372);

    // Certificate Body Text
    ctx.fillStyle = '#334155';
    ctx.font = '20px sans-serif';
    ctx.fillText('are officially recognized as Best Friends Forever.', 600, 460);
    ctx.fillText('Through laughter, tears, paper boats, late-night talks, and unspoken promises,', 600, 495);
    ctx.fillText('their bond shall remain unbroken till the end of time.', 600, 530);

    // Footer Info
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('ISSUED ON: Friendship Day 2026', 300, 680);
    ctx.fillText('CONCEPT & DIRECTION: Fenil Limbachiya', 900, 680);

    // Gold Seal Badge
    ctx.beginPath();
    ctx.arc(600, 670, 45, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('GOLDEN BOND', 600, 675);

    return canvas;
  };

  // Direct Save/Download to Gallery via Native Blob URL
  const handleDownloadGalleryImage = () => {
    triggerConfetti();
    const canvas = generateCanvas();
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Friendship-Certificate-${yourName}-${friendName}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    }, 'image/jpeg', 0.95);
  };

  // Direct PDF Document Download
  const handleDownloadPDF = () => {
    triggerConfetti();
    const canvas = generateCanvas();
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [1200, 800]
    });

    pdf.addImage(dataUrl, 'JPEG', 0, 0, 1200, 800);
    pdf.save(`Friendship-Certificate-${yourName}-${friendName}.pdf`);
  };

  const handleShareWhatsApp = () => {
    sfx.playClickSFX();
    const text = encodeURIComponent(
      `🎉 Happy Friendship Day! Check out the emotional story & official Best Friends Certificate for ${yourName} & ${friendName} created by Fenil Limbachiya! ❤️`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md shadow-lg">
          <Award className="w-4 h-4 text-amber-400" />
          OFFICIAL CERTIFICATE
        </div>

        <h2 className="text-4xl sm:text-6xl font-bold font-cartoon text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-100 text-center mb-3">
          Best Friends for Life Certificate
        </h2>
        <p className="text-sm sm:text-base text-slate-300 text-center max-w-lg mb-8">
          Download your official Friendship Certificate directly to your device Gallery or Files below!
        </p>

        {/* Theme Selector */}
        <div className="flex items-center gap-3 mb-10 bg-white/10 px-5 py-2.5 rounded-full border border-white/20 shadow-xl">
          <span className="text-xs font-bold font-cartoon text-amber-300 flex items-center gap-1.5">
            <Palette className="w-4 h-4" /> Theme:
          </span>
          <button
            onClick={() => {
              sfx.playClickSFX();
              setTheme('gold');
            }}
            className={`px-3.5 py-1 rounded-full text-xs font-bold font-cartoon cursor-pointer transition ${theme === 'gold' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'}`}
          >
            Royal Gold
          </button>
          <button
            onClick={() => {
              sfx.playClickSFX();
              setTheme('pink');
            }}
            className={`px-3.5 py-1 rounded-full text-xs font-bold font-cartoon cursor-pointer transition ${theme === 'pink' ? 'bg-rose-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'}`}
          >
            Rose Pink
          </button>
          <button
            onClick={() => {
              sfx.playClickSFX();
              setTheme('blue');
            }}
            className={`px-3.5 py-1 rounded-full text-xs font-bold font-cartoon cursor-pointer transition ${theme === 'blue' ? 'bg-sky-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'}`}
          >
            Sapphire Blue
          </button>
        </div>

        {/* Certificate Card Design */}
        <div
          className={`relative w-full max-w-3xl bg-gradient-to-br ${currentStyle.bg} p-8 sm:p-12 rounded-3xl border-8 ${currentStyle.border} shadow-2xl text-slate-900 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300`}
        >
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-amber-600" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-amber-600" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-amber-600" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-amber-600" />

          {/* Certificate Inner Content */}
          <div className={`flex flex-col items-center text-center border-2 border-dashed ${currentStyle.innerBorder} p-6 sm:p-10 rounded-2xl bg-white/90`}>
            
            <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${currentStyle.badgeBg} flex items-center justify-center text-white mb-4 shadow-lg`}>
              <Award className="w-8 h-8" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-slate-700 mb-1 font-cartoon">
              FRIENDSHIP DAY 2026 OFFICIAL CERTIFICATE
            </span>

            <h3 className={`text-2xl sm:text-4xl font-bold font-cartoon ${currentStyle.titleColor} mb-4`}>
              Certificate of Best Friends
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mb-4">
              This certificate is proudly awarded to confirm that
            </p>

            {/* Names Banner */}
            <div className={`my-2 px-8 py-3 rounded-2xl bg-gradient-to-r ${currentStyle.namesBg} border border-amber-300 shadow-inner`}>
              <span className="text-2xl sm:text-4xl font-bold font-cartoon text-slate-950">
                {yourName} & {friendName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 my-4 max-w-md leading-relaxed">
              are officially recognized as <strong className="text-slate-950">Best Friends Forever</strong>. Through laughter, tears, paper boats, late-night talks, and unspoken promises, their bond shall remain unbroken.
            </p>

            <div className="w-full flex items-center justify-between mt-6 pt-6 border-t border-slate-200">
              <div className="flex flex-col items-start">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Issued On</span>
                <span className="text-xs font-bold text-slate-900">Friendship Day 2026</span>
              </div>

              {/* Seal Badge */}
              <div className={`w-16 h-16 rounded-full ${currentStyle.sealBg} flex items-center justify-center font-bold font-cartoon text-[10px] shadow-md transform rotate-12 border-4`}>
                GOLDEN BOND
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Created By</span>
                <span className="text-xs font-bold text-amber-900 font-cartoon">Fenil Limbachiya</span>
              </div>
            </div>

          </div>
        </div>

        {/* Download Success Confirmation Toast */}
        {downloadSuccess && (
          <div className="mt-4 px-6 py-2 rounded-full bg-emerald-500/90 text-white font-cartoon font-bold text-xs shadow-lg animate-bounce flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Certificate saved directly to your device Gallery / Downloads!
          </div>
        )}

        {/* Action Buttons: Direct Save to Gallery & PDF Download */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={handleDownloadGalleryImage}
            className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 text-slate-950 font-cartoon font-bold text-sm shadow-2xl hover:scale-105 transition-all cursor-pointer border-2 border-white/40"
          >
            <Download className="w-5 h-5" />
            Save Direct to Gallery / Downloads
          </button>

          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-cartoon font-bold text-sm shadow-2xl hover:scale-105 transition-all cursor-pointer border border-white/30"
          >
            <FileText className="w-4.5 h-4.5" />
            Download PDF Document
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-emerald-600 text-white font-cartoon font-bold text-sm shadow-2xl hover:bg-emerald-500 transition-all cursor-pointer border border-white/30 transform hover:scale-105"
          >
            <Share2 className="w-4.5 h-4.5" />
            Share on WhatsApp
          </button>
        </div>

      </div>
    </section>
  );
};
