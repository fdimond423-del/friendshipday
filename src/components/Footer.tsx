import React from 'react';
import { Phone, Mail, Heart, ArrowRight, Star, Zap, CheckCircle2, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white relative border-t-2 border-rose-500/40 overflow-hidden select-none">
      
      {/* Floating WhatsApp Quick Action Button (Bottom Left) */}
      <a
        href="https://wa.me/918200095497?text=Hi%20Fenil!%20I%20saw%20your%20Friendship%20Chronicles%20website%20and%20want%20to%20order%20a%20custom%20website!"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-cartoon font-bold text-xs shadow-2xl shadow-emerald-500/50 transition-all transform hover:scale-110 border border-white/30 cursor-pointer"
        title="Chat on WhatsApp with Fenil Limbachiya"
      >
        <MessageCircle className="w-4 h-4 fill-current" />
        <span>WhatsApp Chat</span>
      </a>

      {/* Dynamic Animated Ambient Mesh Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-rose-600/20 via-purple-600/20 to-amber-500/20 rounded-full blur-[140px] animate-pulse-glow" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10 flex flex-col items-center">
        
        {/* TAGDA PROMO CARD: Custom Animated Website Order Banner */}
        <div className="w-full max-w-4xl mb-16 p-8 sm:p-12 rounded-[36px] bg-gradient-to-br from-slate-900/90 via-purple-950/80 to-slate-900/90 border-2 border-amber-400/50 shadow-[0_20px_60px_rgba(245,158,11,0.2)] backdrop-blur-2xl relative overflow-hidden group">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left relative z-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400/20 to-rose-500/20 text-amber-300 border border-amber-400/40 text-xs font-bold font-cartoon uppercase tracking-wider mb-3">
                <Zap className="w-3.5 h-3.5 text-amber-300 fill-current animate-bounce" />
                LIMITED FRIENDSHIP DAY OFFER
              </span>

              <h3 className="text-3xl sm:text-4xl font-bold font-cartoon text-white mb-3 leading-tight">
                Want a Custom Animated Story Website for your Loved Ones?
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
                Get an ultra-premium, interactive 3D animated story website for Birthdays, Anniversaries, Weddings & Friendship Day!
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-amber-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Fully Automated Presentation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Background Music & SFX
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Certificate & Polaroid Gallery
                </span>
              </div>
            </div>

            {/* Price Badge & CTA Button */}
            <div className="flex flex-col items-center lg:items-end shrink-0 bg-slate-950/80 p-6 rounded-3xl border border-white/15 shadow-2xl">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">
                Price Starts From
              </span>
              <span className="text-4xl sm:text-5xl font-bold font-cartoon text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-100 my-1 animate-pulse">
                ₹20,000
              </span>
              <a
                href="https://wa.me/918200095497?text=Hi%20Fenil!%20I%20want%20to%20order%20a%20new%20custom%20animated%20story%20website%20starting%20from%2020000!"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 text-slate-950 font-cartoon font-bold text-base shadow-2xl hover:shadow-amber-400/50 hover:scale-105 transition-all cursor-pointer border border-white/30"
              >
                <span>ORDER ON WHATSAPP</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Ending Credits Header */}
        <div className="text-center max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-widest mb-3">
            <Star className="w-3.5 h-3.5 fill-current" />
            THANK YOU FOR EXPERIENCING THIS STORY
          </div>

          <h4 className="text-2xl sm:text-3xl font-bold font-cartoon text-amber-300 mb-2 tracking-wide">
            THE FRIENDSHIP CHRONICLES
          </h4>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
            Designed & crafted with passion to celebrate true friendship.
          </p>
        </div>

        {/* Action Contact Badges: Phone, WhatsApp, Email */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {/* Phone Call */}
          <a
            href="tel:8200095497"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-panel-ultra text-slate-200 hover:text-white border border-white/15 hover:border-amber-400/60 transition-all text-xs font-bold font-cartoon shadow-lg"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            Call: 8200095497
          </a>

          {/* WhatsApp Direct Chat */}
          <a
            href="https://wa.me/918200095497?text=Hi%20Fenil!%20I%20want%20to%20connect%20with%20you%20regarding%20the%20website."
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-panel-ultra text-slate-200 hover:text-white border border-white/15 hover:border-emerald-400/60 transition-all text-xs font-bold font-cartoon shadow-lg"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
            WhatsApp: 8200095497
          </a>

          {/* Email */}
          <a
            href="mailto:fdimond423@gmail.com"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-panel-ultra text-slate-200 hover:text-white border border-white/15 hover:border-rose-400/60 transition-all text-xs font-bold font-cartoon shadow-lg"
          >
            <Mail className="w-4 h-4 text-rose-400" />
            fdimond423@gmail.com
          </a>
        </div>

        {/* Creator Sign Off */}
        <div className="pt-8 border-t border-slate-800/80 w-full text-center flex flex-col items-center">
          <p className="text-sm text-slate-300 font-medium">
            Concept & Creative Direction:{' '}
            <strong className="text-amber-300 font-cartoon text-base ml-1">
              Fenil Limbachiya
            </strong>
          </p>
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5 font-medium">
            Created with passion for Friendship Day <Heart className="w-4 h-4 text-rose-500 fill-current inline animate-bounce" />
          </p>
        </div>

      </div>
    </footer>
  );
};
